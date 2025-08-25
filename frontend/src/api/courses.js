import request from '@/utils/request'

export const coursesApi = {
  // 获取课程列表
  getCourses() {
    return request({
      url: '/courses',
      method: 'get'
    })
  },

  // 获取指定学期的课程
  getCoursesBySemester(semester) {
    return request({
      url: `/courses/semester/${semester}`,
      method: 'get'
    })
  },

  // 获取指定类型的课程
  getCoursesByType(type) {
    return request({
      url: `/courses/type/${type}`,
      method: 'get'
    })
  },

  // 获取课程详情
  getCourse(id) {
    return request({
      url: `/courses/${id}`,
      method: 'get'
    })
  },

  // 获取学分统计
  getCreditsSummary() {
    return request({
      url: '/courses/summary/credits',
      method: 'get'
    })
  }
} 