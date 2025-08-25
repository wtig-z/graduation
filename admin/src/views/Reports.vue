<template>
  <div class="reports">
    <el-row :gutter="20">
      <el-col :span="6">
        <el-card>
          <div class="stat-card">
            <div class="stat-number">{{ stats.totalUsers }}</div>
            <div class="stat-label">总用户数</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card>
          <div class="stat-card">
            <div class="stat-number">{{ stats.totalCourses }}</div>
            <div class="stat-label">总课程数</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card>
          <div class="stat-card">
            <div class="stat-number">{{ stats.activeUsers }}</div>
            <div class="stat-label">活跃用户</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card>
          <div class="stat-card">
            <div class="stat-number">{{ stats.completionRate }}%</div>
            <div class="stat-label">完成率</div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="12">
        <el-card>
          <template #header>
            <span>用户增长趋势</span>
          </template>
          <div class="chart-container">
            <div class="chart-placeholder">图表区域</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card>
          <template #header>
            <span>课程学习统计</span>
          </template>
          <div class="chart-container">
            <div class="chart-placeholder">图表区域</div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row style="margin-top: 20px;">
      <el-col :span="24">
        <el-card>
          <template #header>
            <span>详细报表</span>
          </template>
          <el-table :data="reportData" style="width: 100%">
            <el-table-column prop="date" label="日期" width="120" />
            <el-table-column prop="newUsers" label="新增用户" width="100" />
            <el-table-column prop="activeUsers" label="活跃用户" width="100" />
            <el-table-column prop="courseViews" label="课程浏览" width="100" />
            <el-table-column prop="completions" label="完成数" width="100" />
            <el-table-column prop="avgTime" label="平均学习时长" width="120" />
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { reportApi } from '@/api/admin'

const stats = ref({
  totalUsers: 0,
  totalCourses: 0,
  activeUsers: 0,
  completionRate: 0
})

const reportData = ref([])

const loadReportData = async () => {
  try {
    // 从后端API获取报表数据
    const [learningRes, activityRes] = await Promise.all([
      reportApi.getLearningStats(),
      reportApi.getActivityStats()
    ])
    
    if (learningRes.data && learningRes.data.overview) {
      stats.value = {
        totalUsers: learningRes.data.overview.totalUsers,
        totalCourses: learningRes.data.overview.totalCourses,
        activeUsers: learningRes.data.overview.activeUsers,
        completionRate: learningRes.data.overview.averageCompletionRate
      }
    }
    
    if (activityRes.data && activityRes.data.overview) {
      // 可以添加更多活动统计数据
      console.log('活动统计数据:', activityRes.data)
    }
  } catch (error) {
    console.error('加载报表数据失败:', error)
    ElMessage.error('加载报表数据失败，请检查后端服务')
  }
}

onMounted(() => {
  loadReportData()
})
</script>

<style scoped>
.reports {
  padding: 20px;
}

.stat-card {
  text-align: center;
  padding: 20px 0;
}

.stat-number {
  font-size: 32px;
  font-weight: bold;
  color: #409eff;
  margin-bottom: 8px;
}

.stat-label {
  font-size: 14px;
  color: #666;
}

.chart-container {
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.chart-placeholder {
  color: #999;
  font-size: 16px;
}
</style> 