<template>
  <div class="operation-logs">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>操作日志</span>
          <div class="header-actions">
            <el-date-picker
              v-model="dateRange"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              format="YYYY-MM-DD"
              value-format="YYYY-MM-DD"
              style="margin-right: 10px;"
            />
            <el-select v-model="logType" placeholder="日志类型" style="width: 120px; margin-right: 10px;">
              <el-option label="全部" value="" />
              <el-option label="登录" value="login" />
              <el-option label="操作" value="operation" />
              <el-option label="错误" value="error" />
            </el-select>
            <el-button type="primary" @click="handleSearch">搜索</el-button>
            <el-button @click="handleExport">导出</el-button>
          </div>
        </div>
      </template>
      
      <el-table :data="logs" v-loading="loading" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="username" label="用户名" width="120" />
        <el-table-column prop="action" label="操作" />
        <el-table-column prop="type" label="类型" width="100">
          <template #default="scope">
            <el-tag :type="getTagType(scope.row.type)">
              {{ getTypeLabel(scope.row.type) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="ip" label="IP地址" width="120" />
        <el-table-column prop="userAgent" label="用户代理" show-overflow-tooltip />
        <el-table-column prop="createTime" label="时间" width="180" />
      </el-table>
      
      <div class="pagination-container">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { adminApi } from '@/api/admin'

const loading = ref(false)
const logs = ref([])
const dateRange = ref([])
const logType = ref('')
const currentPage = ref(1)
const pageSize = ref(20)
const total = ref(0)

const loadLogs = async () => {
  loading.value = true
  try {
    // 从后端API获取日志数据
    const response = await adminApi.getLogs({
      page: currentPage.value,
      limit: pageSize.value,
      type: logType.value,
      startDate: dateRange.value?.[0],
      endDate: dateRange.value?.[1]
    })
    
    if (response.data && response.data.logs) {
      logs.value = response.data.logs
      total.value = response.data.total || 0
    } else {
      console.error('后端返回数据格式错误:', response)
      ElMessage.error('后端返回数据格式错误')
    }
  } catch (error) {
    console.error('加载日志失败:', error)
    ElMessage.error('加载日志失败，请检查后端服务')
  } finally {
    loading.value = false
  }
}

const getTagType = (type) => {
  const types = {
    login: 'success',
    operation: 'primary',
    error: 'danger'
  }
  return types[type] || 'info'
}

const getTypeLabel = (type) => {
  const labels = {
    login: '登录',
    operation: '操作',
    error: '错误'
  }
  return labels[type] || type
}

const handleSearch = () => {
  currentPage.value = 1
  loadLogs()
}

const handleExport = () => {
  ElMessage.info('导出功能开发中')
}

const handleSizeChange = (val) => {
  pageSize.value = val
  loadLogs()
}

const handleCurrentChange = (val) => {
  currentPage.value = val
  loadLogs()
}

onMounted(() => {
  loadLogs()
})
</script>

<style scoped>
.operation-logs {
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-actions {
  display: flex;
  align-items: center;
}

.pagination-container {
  margin-top: 20px;
  text-align: right;
}
</style> 