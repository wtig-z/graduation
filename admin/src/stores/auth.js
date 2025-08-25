import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { adminApi } from '@/api/admin'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('admin_token') || '')
  const adminInfo = ref(JSON.parse(localStorage.getItem('admin_info') || '{}'))

  const isAuthenticated = computed(() => !!token.value)
  const hasRole = computed(() => (role) => adminInfo.value.roles?.includes(role))
  const hasPermission = computed(() => (permission) => {
    if (hasRole.value('super_admin')) return true
    // 这里可以根据实际权限系统进行更复杂的权限检查
    return true
  })

  const login = async (credentials) => {
    try {
      const response = await adminApi.login(credentials)
      const { token: newToken, admin } = response.data
      
      token.value = newToken
      adminInfo.value = admin
      
      localStorage.setItem('admin_token', newToken)
      localStorage.setItem('admin_info', JSON.stringify(admin))
      
      return { success: true }
    } catch (error) {
      console.error('登录失败:', error)
      return { 
        success: false, 
        error: error.response?.data?.error || '登录失败' 
      }
    }
  }

  const logout = async () => {
    try {
      if (token.value) {
        await adminApi.logout()
      }
    } catch (error) {
      console.error('登出失败:', error)
    } finally {
      token.value = ''
      adminInfo.value = {}
      localStorage.removeItem('admin_token')
      localStorage.removeItem('admin_info')
    }
  }

  const getProfile = async () => {
    try {
      const response = await adminApi.getProfile()
      adminInfo.value = response.data.admin
      localStorage.setItem('admin_info', JSON.stringify(response.data.admin))
      return { success: true }
    } catch (error) {
      console.error('获取用户信息失败:', error)
      return { 
        success: false, 
        error: error.response?.data?.error || '获取用户信息失败' 
      }
    }
  }

  const updateToken = (newToken) => {
    token.value = newToken
    localStorage.setItem('admin_token', newToken)
  }

  return {
    token,
    adminInfo,
    isAuthenticated,
    hasRole,
    hasPermission,
    login,
    logout,
    getProfile,
    updateToken
  }
}) 