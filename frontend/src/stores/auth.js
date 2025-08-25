import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authApi } from '@/api/auth'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('token') || null)

  const isAuthenticated = computed(() => !!token.value)
  const userProfile = computed(() => user.value?.profile || {})

  // 登录
  const login = async (credentials) => {
    try {
      const response = await authApi.login(credentials)
      const { token: newToken, user: userData } = response.data
      
      token.value = newToken
      user.value = userData
      
      localStorage.setItem('token', newToken)
      
      return { success: true }
    } catch (error) {
      console.error('登录失败:', error)
      return { 
        success: false, 
        error: error.response?.data?.error || '登录失败' 
      }
    }
  }

  // 注册
  const register = async (userData) => {
    try {
      const response = await authApi.register(userData)
      const { token: newToken, user: newUser } = response.data
      
      token.value = newToken
      user.value = newUser
      
      localStorage.setItem('token', newToken)
      
      return { success: true }
    } catch (error) {
      console.error('注册失败:', error)
      return { 
        success: false, 
        error: error.response?.data?.error || '注册失败' 
      }
    }
  }

  // 登出
  const logout = () => {
    token.value = null
    user.value = null
    localStorage.removeItem('token')
  }

  // 验证token
  const verifyToken = async () => {
    if (!token.value) return false
    
    try {
      const response = await authApi.verifyToken()
      user.value = response.data.user
      return true
    } catch (error) {
      console.error('Token验证失败:', error)
      logout()
      return false
    }
  }

  // 更新用户资料
  const updateProfile = (profileData) => {
    if (user.value) {
      user.value.profile = { ...user.value.profile, ...profileData }
    }
  }

  return {
    user,
    token,
    isAuthenticated,
    userProfile,
    login,
    register,
    logout,
    verifyToken,
    updateProfile
  }
}) 