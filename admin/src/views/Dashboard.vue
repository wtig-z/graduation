<template>
  <div class="dashboard">
    <!-- 页面头部 -->
    <div class="page-header">
      <h1 class="page-title">仪表盘</h1>
      <p class="page-subtitle">系统概览与实时监控</p>
    </div>

    <!-- 统计概览 -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon">
          <el-icon size="48" color="#409eff"><User /></el-icon>
        </div>
        <div class="stat-value">{{ overview.today?.newUsers || 0 }}</div>
        <div class="stat-label">今日新增用户</div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon">
          <el-icon size="48" color="#67c23a"><View /></el-icon>
        </div>
        <div class="stat-value">{{ overview.today?.activeUsers || 0 }}</div>
        <div class="stat-label">今日活跃用户</div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon">
          <el-icon size="48" color="#e6a23c"><Calendar /></el-icon>
        </div>
        <div class="stat-value">{{ overview.today?.newPlans || 0 }}</div>
        <div class="stat-label">今日新增计划</div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon">
          <el-icon size="48" color="#f56c6c"><Pointer /></el-icon>
        </div>
        <div class="stat-value">{{ overview.today?.recommendationClicks || 0 }}</div>
        <div class="stat-label">今日推荐点击</div>
      </div>
    </div>

    <!-- 系统概览 -->
    <div class="dashboard-overview">
      <div class="overview-card">
        <div class="card-header">
          <div class="card-title">本周数据</div>
          <div class="card-icon">
            <el-icon><TrendCharts /></el-icon>
          </div>
        </div>
        <div class="card-content">
          <div class="card-value">{{ overview.thisWeek?.newUsers || 0 }}</div>
          <div class="card-label">新增用户</div>
        </div>
      </div>
      
      <div class="overview-card">
        <div class="card-header">
          <div class="card-title">本月数据</div>
          <div class="card-icon">
            <el-icon><TrendCharts /></el-icon>
          </div>
        </div>
        <div class="card-content">
          <div class="card-value">{{ overview.thisMonth?.newUsers || 0 }}</div>
          <div class="card-label">新增用户</div>
        </div>
      </div>
      
      <div class="overview-card">
        <div class="card-header">
          <div class="card-title">平均完成率</div>
          <div class="card-icon">
            <el-icon><PieChart /></el-icon>
          </div>
        </div>
        <div class="card-content">
          <div class="card-value">{{ overview.metrics?.averageCompletionRate || 0 }}%</div>
          <div class="card-label">学习计划完成率</div>
        </div>
      </div>
      
      <div class="overview-card">
        <div class="card-header">
          <div class="card-title">弱科占比</div>
          <div class="card-icon">
            <el-icon><Warning /></el-icon>
          </div>
        </div>
        <div class="card-content">
          <div class="card-value">{{ overview.metrics?.weakSubjectRate || 0 }}%</div>
          <div class="card-label">需要补强的科目</div>
        </div>
      </div>
    </div>

    <!-- 监控图表 -->
    <div class="monitoring-grid">
      <!-- API监控 -->
      <div class="chart-container">
        <h3 class="chart-title">API性能监控</h3>
        <div class="monitoring-stats">
          <el-row :gutter="20">
            <el-col :span="8">
              <div class="metric-item">
                <div class="metric-label">QPS</div>
                <div class="metric-value">{{ monitoring.apiMetrics?.qps || 0 }}</div>
              </div>
            </el-col>
            <el-col :span="8">
              <div class="metric-item">
                <div class="metric-label">P50响应时间</div>
                <div class="metric-value">{{ monitoring.apiMetrics?.responseTime?.p50 || 0 }}ms</div>
              </div>
            </el-col>
            <el-col :span="8">
              <div class="metric-item">
                <div class="metric-label">P99响应时间</div>
                <div class="metric-value">{{ monitoring.apiMetrics?.responseTime?.p99 || 0 }}ms</div>
              </div>
            </el-col>
          </el-row>
        </div>
      </div>
      
      <!-- 服务健康状态 -->
      <div class="chart-container">
        <h3 class="chart-title">服务健康状态</h3>
        <div class="health-status">
          <div 
            v-for="(status, service) in monitoring.serviceHealth" 
            :key="service"
            class="health-item"
          >
            <span class="service-name">{{ getServiceName(service) }}</span>
            <el-tag 
              :type="status === 'healthy' ? 'success' : 'danger'"
              size="small"
            >
              {{ status === 'healthy' ? '正常' : '异常' }}
            </el-tag>
          </div>
        </div>
      </div>
    </div>

    <!-- 告警信息 -->
    <div class="chart-container">
      <h3 class="chart-title">系统告警</h3>
      <div v-if="monitoring.alerts && monitoring.alerts.length > 0">
        <el-alert
          v-for="alert in monitoring.alerts"
          :key="alert.id"
          :title="alert.message"
          :type="alert.type === 'warning' ? 'warning' : 'error'"
          :description="`时间: ${formatTime(alert.timestamp)}`"
          show-icon
          :closable="false"
          style="margin-bottom: 10px"
        />
      </div>
      <div v-else class="no-alerts">
        <el-empty description="暂无告警信息" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { adminApi } from '@/api/admin'
import { User, View, Calendar, Pointer, TrendCharts, PieChart, Warning } from '@element-plus/icons-vue'

const overview = ref({
  today: {},
  thisWeek: {},
  thisMonth: {},
  metrics: {}
})

const monitoring = ref({
  apiMetrics: {},
  serviceHealth: {},
  alerts: []
})

const getServiceName = (service) => {
  const names = {
    redis: 'Redis缓存',
    database: '数据库',
    api: 'API服务'
  }
  return names[service] || service
}

const formatTime = (timestamp) => {
  if (!timestamp) return ''
  return new Date(timestamp).toLocaleString('zh-CN')
}

const loadDashboardData = async () => {
  try {
    const [overviewRes, monitoringRes] = await Promise.all([
      adminApi.getDashboardOverview(),
      adminApi.getDashboardMonitoring()
    ])
    
    overview.value = overviewRes.data
    monitoring.value = monitoringRes.data
  } catch (error) {
    console.error('加载仪表盘数据失败:', error)
  }
}

onMounted(() => {
  loadDashboardData()
})
</script>

<style scoped>
.monitoring-stats {
  padding: 20px 0;
}

.metric-item {
  text-align: center;
  padding: 20px;
}

.metric-label {
  font-size: 14px;
  color: #909399;
  margin-bottom: 8px;
}

.metric-value {
  font-size: 24px;
  font-weight: 600;
  color: #303133;
}

.health-status {
  padding: 20px 0;
}

.health-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #ebeef5;
}

.health-item:last-child {
  border-bottom: none;
}

.service-name {
  font-size: 14px;
  color: #606266;
}

.no-alerts {
  padding: 40px 0;
  text-align: center;
}
</style> 