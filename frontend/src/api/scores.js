import request from '@/utils/request'

export const scoresApi = {
  // 获取成绩列表
  getScores() {
    return request({
      url: '/scores',
      method: 'get'
    })
  },

  // 获取指定学期的成绩
  getScoresBySemester(semester) {
    return request({
      url: `/scores/semester/${semester}`,
      method: 'get'
    })
  },

  // 获取成绩趋势
  getScoreTrend() {
    return request({
      url: '/scores/trend',
      method: 'get'
    })
  },

  // 获取弱科分析
  getWeakSubjects() {
    return request({
      url: '/scores/weak-subjects',
      method: 'get'
    })
  },

  // 获取优势科目分析
  getStrongSubjects() {
    return request({
      url: '/scores/strong-subjects',
      method: 'get'
    })
  },

  // 获取成绩分布
  getScoreDistribution() {
    return request({
      url: '/scores/distribution',
      method: 'get'
    })
  }
} 