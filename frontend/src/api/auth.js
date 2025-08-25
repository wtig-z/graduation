import request from '@/utils/request'

export const authApi = {
  // 登录
  login(credentials) {
    return request({
      url: '/auth/login',
      method: 'post',
      data: credentials
    })
  },

  // 注册
  register(userData) {
    return request({
      url: '/auth/register',
      method: 'post',
      data: userData
    })
  },

  // 验证token
  verifyToken() {
    return request({
      url: '/auth/verify',
      method: 'get'
    })
  }
} 