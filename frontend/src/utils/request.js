import axios from 'axios'
import { useAuthStore } from '@/stores/auth'

// 创建axios实例
const service = axios.create({
  baseURL: '/api',
  timeout: 8000, // 减少超时时间
  retry: 1, // 重试次数
  retryDelay: 1000 // 重试延迟
})

// 请求拦截器
service.interceptors.request.use(
  config => {
    const authStore = useAuthStore()
    if (authStore.token) {
      config.headers.Authorization = `Bearer ${authStore.token}`
    }
    // 添加请求开始时间戳
    config.metadata = { startTime: new Date() }
    return config
  },
  error => Promise.reject(error)
)

// 响应拦截器
service.interceptors.response.use(
  response => {
    // 计算请求耗时
    const endTime = new Date()
    const startTime = response.config.metadata?.startTime
    if (startTime) {
      const duration = endTime - startTime
      if (duration > 1000) {
        console.warn(`API请求耗时较长: ${response.config.url} - ${duration}ms`)
      }
    }
    return response
  },
  error => {
    if (error.response) {
      const { status, data } = error.response
      if (status === 401) {
        const authStore = useAuthStore()
        authStore.logout()
        window.location.href = '/login'
      } else if (status >= 500) {
        console.error('服务器内部错误', data)
      }
    } else if (error.request) {
      console.error('网络错误')
    } else {
      console.error('请求配置错误')
    }
    return Promise.reject(error)
  }
)

export default service 