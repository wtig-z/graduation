import request from '@/utils/request'

export const profileApi = {
  // 获取个人信息
  getProfile() {
    return request({
      url: '/profile',
      method: 'get'
    })
  },

  // 更新个人信息
  updateProfile(data) {
    return request({
      url: '/profile',
      method: 'put',
      data
    })
  },

  // 上传头像
  uploadAvatar(file) {
    const formData = new FormData()
    formData.append('avatar', file)
    
    return request({
      url: '/profile/avatar',
      method: 'post',
      data: formData,
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  },

  // 获取专业列表
  getMajors() {
    return request({
      url: '/profile/majors',
      method: 'get'
    })
  },

  // 获取年级列表
  getGrades() {
    return request({
      url: '/profile/grades',
      method: 'get'
    })
  },

  // 获取兴趣标签
  getInterests() {
    return request({
      url: '/profile/interests',
      method: 'get'
    })
  }
} 