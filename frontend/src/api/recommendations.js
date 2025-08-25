import request from '@/utils/request'

export const recommendationsApi = {
  getAll(params) {
    return request({ url: '/recommendations', method: 'get', params })
  },
  getByType(type, params) {
    return request({ url: `/recommendations/type/${type}`, method: 'get', params })
  },
  getDetail(id) {
    return request({ url: `/recommendations/${id}`, method: 'get' })
  },
  search(params) {
    return request({ url: '/recommendations/search', method: 'get', params })
  },
  stats() {
    return request({ url: '/recommendations/stats/types', method: 'get' })
  }
} 