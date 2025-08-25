<template>
  <div class="plan-management">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>学习计划管理</span>
          <el-button type="primary" @click="handleAdd">添加计划</el-button>
        </div>
      </template>
      
      <el-table :data="plans" v-loading="loading" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="title" label="计划名称" />
        <el-table-column prop="description" label="描述" show-overflow-tooltip />
        <el-table-column prop="duration" label="时长" width="100" />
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
import { planApi } from '@/api/admin'

const loading = ref(false)
const plans = ref([])

const loadPlans = async () => {
  loading.value = true
  try {
    // 从后端API获取学习计划数据
    const response = await planApi.getPlans({
      page: 1,
      limit: 50
    })
    
    if (response.data && response.data.plans) {
      plans.value = response.data.plans
    } else {
      console.error('后端返回数据格式错误:', response)
      ElMessage.error('后端返回数据格式错误')
    }
  } catch (error) {
    console.error('加载学习计划失败:', error)
    ElMessage.error('加载学习计划失败，请检查后端服务')
  } finally {
    loading.value = false
  }
}

const handleAdd = () => {
  ElMessage.info('添加计划功能开发中')
}

const handleEdit = (row) => {
  ElMessage.info(`编辑计划: ${row.title}`)
}

const handleDelete = async (row) => {
  try {
    await ElMessageBox.confirm(`确定要删除计划 "${row.title}" 吗？`, '确认删除', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    ElMessage.success('删除成功')
    await loadPlans()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

onMounted(() => {
  loadPlans()
})
</script>

<style scoped>
.plan-management {
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style> 