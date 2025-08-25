import request from '@/utils/request'

export const planApi = {
  // 获取学习计划列表
  getPlans() {
    return request({
      url: '/plan',
      method: 'get'
    })
  },

  // 获取指定学习计划详情
  getPlan(id) {
    return request({
      url: `/plan/${id}`,
      method: 'get'
    })
  },

  // 创建学习计划
  createPlan(data) {
    return request({
      url: '/plan',
      method: 'post',
      data
    })
  },

  // 更新学习计划状态
  updatePlanStatus(id, status) {
    return request({
      url: `/plan/${id}/status`,
      method: 'put',
      data: { status }
    })
  },

  // 更新学习进度
  updatePlanProgress(id, progress) {
    return request({
      url: `/plan/${id}/progress`,
      method: 'put',
      data: { progress }
    })
  },

  // 完成任务
  completeTask(planId, taskId) {
    return request({
      url: `/plan/${planId}/tasks/${taskId}/complete`,
      method: 'post'
    })
  },

  // 完成里程碑
  completeMilestone(planId, milestoneId) {
    return request({
      url: `/plan/${planId}/milestones/${milestoneId}/complete`,
      method: 'post'
    })
  },

  // 删除学习计划
  deletePlan(id) {
    return request({
      url: `/plan/${id}`,
      method: 'delete'
    })
  },

  // 获取学习统计
  getPlanStats() {
    return request({
      url: '/plan/stats/summary',
      method: 'get'
    })
  }
} 