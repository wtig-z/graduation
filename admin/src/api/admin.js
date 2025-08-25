import request from './request'

export const adminApi = {
  // 认证相关
  login: (data) => request.post('/admin/auth/login', data),
  logout: () => request.post('/admin/auth/logout'),
  getProfile: () => request.get('/admin/auth/profile'),

  // 角色管理
  getRoles: () => request.get('/admin/roles'),

  // 管理员管理
  getAdmins: (params) => request.get('/admin/admins', { params }),
  createAdmin: (data) => request.post('/admin/admins', data),
  updateAdminStatus: (id, data) => request.put(`/admin/admins/${id}/status`, data),

  // 仪表盘
  getDashboardOverview: () => request.get('/admin/dashboard/overview'),
  getDashboardMonitoring: () => request.get('/admin/dashboard/monitoring'),

  // 操作日志
  getLogs: (params) => request.get('/admin/logs', { params }),
  getLogStats: (params) => request.get('/admin/logs/stats', { params })
}

export const userApi = {
  // 用户管理
  getUsers: (params) => request.get('/admin/users', { params }),
  getUserDetail: (id) => request.get(`/admin/users/${id}`),
  updateUserStatus: (id, data) => request.put(`/admin/users/${id}/status`, data),
  updateUserProfile: (id, data) => request.put(`/admin/users/${id}/profile`, data),
  resetUserPassword: (id) => request.post(`/admin/users/${id}/reset-password`),
  batchOperation: (data) => request.post('/admin/users/batch', data),
  exportUsers: (params) => request.get('/admin/users/export/csv', { params, responseType: 'blob' }),

  // 用户数据
  getMajors: () => request.get('/admin/users/majors/list'),
  getGrades: () => request.get('/admin/users/grades/list')
}

export const courseApi = {
  // 课程管理
  getCourses: (params) => request.get('/admin/courses', { params }),
  getCourseDetail: (id) => request.get(`/admin/courses/${id}`),
  createCourse: (data) => request.post('/admin/courses', data),
  updateCourse: (id, data) => request.put(`/admin/courses/${id}`, data),
  updateCourseStatus: (id, data) => request.put(`/admin/courses/${id}/status`, data),
  deleteCourse: (id) => request.delete(`/admin/courses/${id}`),
  exportCourses: (params) => request.get('/admin/courses/export/csv', { params, responseType: 'blob' }),

  // 知识点管理
  getKnowledgePoints: (params) => request.get('/admin/courses/knowledge-points/list', { params }),
  getKnowledgeTree: () => request.get('/admin/courses/knowledge-points/tree'),
  bindKnowledgePoints: (id, data) => request.post(`/admin/courses/${id}/knowledge-points`, data),

  // 课程统计
  getCourseStats: () => request.get('/admin/courses/stats/summary')
}

export const recommendationApi = {
  // 推荐资源管理
  getRecommendations: (params) => request.get('/admin/recommendations', { params }),
  getRecommendationDetail: (id) => request.get(`/admin/recommendations/${id}`),
  createRecommendation: (data) => request.post('/admin/recommendations', data),
  updateRecommendation: (id, data) => request.put(`/admin/recommendations/${id}`, data),
  updateRecommendationStatus: (id, data) => request.put(`/admin/recommendations/${id}/status`, data),
  deleteRecommendation: (id) => request.delete(`/admin/recommendations/${id}`),

  // 推荐类型管理
  getRecommendationTypes: () => request.get('/admin/recommendations/types'),
  updateRecommendationType: (id, data) => request.put(`/admin/recommendations/types/${id}`, data),

  // 推荐策略管理
  getRecommendationStrategies: () => request.get('/admin/recommendations/strategies'),
  updateRecommendationStrategy: (id, data) => request.put(`/admin/recommendations/strategies/${id}`, data)
}

export const planApi = {
  // 学习计划管理
  getPlans: (params) => request.get('/admin/plans', { params }),
  getPlanDetail: (id) => request.get(`/admin/plans/${id}`),
  createPlan: (data) => request.post('/admin/plans', data),
  updatePlan: (id, data) => request.put(`/admin/plans/${id}`, data),
  updatePlanStatus: (id, data) => request.put(`/admin/plans/${id}/status`, data),
  deletePlan: (id) => request.delete(`/admin/plans/${id}`),

  // 计划模板管理
  getPlanTemplates: () => request.get('/admin/plans/templates'),
  createPlanTemplate: (data) => request.post('/admin/plans/templates', data),
  updatePlanTemplate: (id, data) => request.put(`/admin/plans/templates/${id}`, data),
  deletePlanTemplate: (id) => request.delete(`/admin/plans/templates/${id}`)
}

export const reportApi = {
  // 学习统计报表
  getLearningStats: (params) => request.get('/admin/reports/learning', { params }),
  getActivityStats: (params) => request.get('/admin/reports/activity', { params }),
  getCustomReport: (params) => request.get('/admin/reports/custom', { params }),
  exportReport: (params) => request.get('/admin/reports/export', { params, responseType: 'blob' })
} 