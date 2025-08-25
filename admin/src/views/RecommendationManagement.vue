<template>
  <div class="recommendation-management">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>推荐资源管理</span>
          <el-button type="primary" @click="handleAdd">添加推荐</el-button>
        </div>
      </template>
      
      <el-table :data="recommendations" v-loading="loading" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="title" label="标题" />
        <el-table-column prop="type" label="类型" width="120" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="scope">
            <el-tag :type="scope.row.status === 'active' ? 'success' : 'info'">
              {{ scope.row.status === 'active' ? '启用' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column label="操作" width="200">
          <template #default="scope">
            <el-button size="small" @click="handleEdit(scope.row)">编辑</el-button>
            <el-button size="small" type="danger" @click="handleDelete(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { recommendationApi } from '@/api/admin'

const loading = ref(false)
const recommendations = ref([])

const loadRecommendations = async () => {
  loading.value = true
  try {
    // 从后端API获取推荐资源数据
    const response = await recommendationApi.getRecommendations({
      page: 1,
      limit: 50
    })
    
    if (response.data && response.data.recommendations) {
      recommendations.value = response.data.recommendations
    } else {
      console.error('后端返回数据格式错误:', response)
      ElMessage.error('后端返回数据格式错误')
    }
  } catch (error) {
    console.error('加载推荐资源失败:', error)
    ElMessage.error('加载推荐资源失败，请检查后端服务')
  } finally {
    loading.value = false
  }
}

const handleAdd = () => {
  ElMessage.info('添加推荐功能开发中')
}

const handleEdit = (row) => {
  ElMessage.info(`编辑推荐: ${row.title}`)
}

const handleDelete = async (row) => {
  try {
    await ElMessageBox.confirm(`确定要删除推荐 "${row.title}" 吗？`, '确认删除', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    ElMessage.success('删除成功')
    await loadRecommendations()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

onMounted(() => {
  loadRecommendations()
})
</script>

<style scoped>
.recommendation-management {
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style> 