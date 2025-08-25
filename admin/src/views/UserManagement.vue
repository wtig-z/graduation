<template>
  <div class="user-management">
    <!-- 页面头部 -->
    <div class="page-header">
      <h1 class="page-title">用户管理</h1>
      <p class="page-subtitle">管理学生用户账号与信息</p>
    </div>

    <!-- 统计卡片 -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon">
          <el-icon size="48" color="#409eff"><User /></el-icon>
        </div>
        <div class="stat-value">{{ userStats.total || 0 }}</div>
        <div class="stat-label">总用户数</div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon">
          <el-icon size="48" color="#67c23a"><Check /></el-icon>
        </div>
        <div class="stat-value">{{ userStats.active || 0 }}</div>
        <div class="stat-label">活跃用户</div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon">
          <el-icon size="48" color="#f56c6c"><Lock /></el-icon>
        </div>
        <div class="stat-value">{{ userStats.locked || 0 }}</div>
        <div class="stat-label">锁定用户</div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon">
          <el-icon size="48" color="#e6a23c"><TrendCharts /></el-icon>
        </div>
        <div class="stat-value">{{ userStats.byMajor ? Object.keys(userStats.byMajor).length : 0 }}</div>
        <div class="stat-label">专业数量</div>
      </div>
    </div>

    <!-- 用户列表 -->
    <div class="content-card">
      <div class="card-header">
        <div class="card-title">用户列表</div>
        <div class="action-buttons">
          <el-button type="primary" @click="handleExport">
            <el-icon><Download /></el-icon>
            导出数据
          </el-button>
          <el-button type="success" @click="handleBatchOperation">
            <el-icon><Operation /></el-icon>
            批量操作
          </el-button>
        </div>
      </div>
      
      <div class="card-body">
        <!-- 搜索工具栏 -->
        <div class="table-toolbar">
          <div class="search-box">
            <el-input
              v-model="searchForm.search"
              placeholder="搜索用户名、姓名、学号、邮箱"
              style="width: 300px"
              clearable
              @input="handleSearch"
            >
              <template #prefix>
                <el-icon><Search /></el-icon>
              </template>
            </el-input>
            
            <el-select
              v-model="searchForm.status"
              placeholder="用户状态"
              clearable
              style="width: 120px"
              @change="handleSearch"
            >
              <el-option label="全部" value="" />
              <el-option label="正常" value="active" />
              <el-option label="锁定" value="locked" />
            </el-select>
            
            <el-select
              v-model="searchForm.major"
              placeholder="专业"
              clearable
              style="width: 150px"
              @change="handleSearch"
            >
              <el-option label="全部" value="" />
              <el-option
                v-for="major in majors"
                :key="major"
                :label="major"
                :value="major"
              />
            </el-select>
            
            <el-select
              v-model="searchForm.grade"
              placeholder="年级"
              clearable
              style="width: 120px"
              @change="handleSearch"
            >
              <el-option label="全部" value="" />
              <el-option
                v-for="grade in grades"
                :key="grade"
                :label="grade"
                :value="grade"
              />
            </el-select>
          </div>
          
          <div class="action-buttons">
            <el-button @click="resetSearch">重置</el-button>
            <el-button type="primary" @click="handleSearch">搜索</el-button>
          </div>
        </div>

        <!-- 用户表格 -->
        <el-table
          v-loading="loading"
          :data="users"
          style="width: 100%"
          @selection-change="handleSelectionChange"
        >
          <el-table-column type="selection" width="55" />
          
          <el-table-column prop="profile.name" label="姓名" width="100" />
          <el-table-column prop="profile.studentId" label="学号" width="120" />
          <el-table-column prop="username" label="用户名" width="120" />
          <el-table-column prop="email" label="邮箱" width="200" />
          <el-table-column prop="profile.major" label="专业" width="150" />
          <el-table-column prop="profile.grade" label="年级" width="80" />
          
          <el-table-column prop="status" label="状态" width="100">
            <template #default="{ row }">
              <el-tag
                :type="row.status === 'active' ? 'success' : 'danger'"
                class="status-tag"
                :class="`status-${row.status}`"
              >
                {{ row.status === 'active' ? '正常' : '锁定' }}
              </el-tag>
            </template>
          </el-table-column>
          
          <el-table-column prop="lastActive" label="最后活跃" width="160">
            <template #default="{ row }">
              {{ formatTime(row.lastActive) }}
            </template>
          </el-table-column>
          
          <el-table-column prop="loginCount" label="登录次数" width="100" />
          
          <el-table-column label="操作" width="200" fixed="right">
            <template #default="{ row }">
              <el-button
                size="small"
                @click="handleViewUser(row)"
              >
                查看
              </el-button>
              <el-button
                size="small"
                :type="row.status === 'active' ? 'warning' : 'success'"
                @click="handleToggleStatus(row)"
              >
                {{ row.status === 'active' ? '锁定' : '解锁' }}
              </el-button>
              <el-button
                size="small"
                type="info"
                @click="handleResetPassword(row)"
              >
                重置密码
              </el-button>
            </template>
          </el-table-column>
        </el-table>

        <!-- 分页 -->
        <div class="pagination-wrapper">
          <el-pagination
            v-model:current-page="pagination.page"
            v-model:page-size="pagination.limit"
            :page-sizes="[10, 20, 50, 100]"
            :total="pagination.total"
            layout="total, sizes, prev, pager, next, jumper"
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
          />
        </div>
      </div>
    </div>

    <!-- 用户详情对话框 -->
    <el-dialog
      v-model="userDetailVisible"
      title="用户详情"
      width="800px"
      :close-on-click-modal="false"
    >
      <div v-if="selectedUser" class="user-detail">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="用户名">{{ selectedUser.username }}</el-descriptions-item>
          <el-descriptions-item label="姓名">{{ selectedUser.profile.name }}</el-descriptions-item>
          <el-descriptions-item label="学号">{{ selectedUser.profile.studentId }}</el-descriptions-item>
          <el-descriptions-item label="邮箱">{{ selectedUser.email }}</el-descriptions-item>
          <el-descriptions-item label="专业">{{ selectedUser.profile.major }}</el-descriptions-item>
          <el-descriptions-item label="年级">{{ selectedUser.profile.grade }}</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="selectedUser.status === 'active' ? 'success' : 'danger'">
              {{ selectedUser.status === 'active' ? '正常' : '锁定' }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="注册时间">{{ formatTime(selectedUser.registrationDate) }}</el-descriptions-item>
        </el-descriptions>

        <!-- 学习画像 -->
        <div class="learning-profile">
          <h4>学习画像</h4>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="总课程数">{{ selectedUser.learningProfile?.totalCourses || 0 }}</el-descriptions-item>
            <el-descriptions-item label="已完成课程">{{ selectedUser.learningProfile?.completedCourses || 0 }}</el-descriptions-item>
            <el-descriptions-item label="平均分">{{ selectedUser.learningProfile?.averageScore || 0 }}</el-descriptions-item>
            <el-descriptions-item label="学习计划数">{{ selectedUser.learningProfile?.learningPlans || 0 }}</el-descriptions-item>
          </el-descriptions>
        </div>

        <!-- 最近活动 -->
        <div class="recent-activities">
          <h4>最近活动</h4>
          <el-timeline>
            <el-timeline-item
              v-for="activity in selectedUser.recentActivities"
              :key="activity.id"
              :timestamp="formatTime(activity.timestamp)"
              :type="getActivityType(activity.action)"
            >
              {{ activity.description }}
            </el-timeline-item>
          </el-timeline>
        </div>
      </div>
    </el-dialog>

    <!-- 批量操作对话框 -->
    <el-dialog
      v-model="batchOperationVisible"
      title="批量操作"
      width="500px"
    >
      <el-form :model="batchForm" label-width="100px">
        <el-form-item label="操作类型">
          <el-select v-model="batchForm.action" placeholder="选择操作">
            <el-option label="批量锁定" value="lock" />
            <el-option label="批量解锁" value="unlock" />
            <el-option label="批量更新资料" value="update_profile" />
          </el-select>
        </el-form-item>
        
        <el-form-item v-if="batchForm.action === 'update_profile'" label="专业">
          <el-select v-model="batchForm.data.major" placeholder="选择专业" clearable>
            <el-option
              v-for="major in majors"
              :key="major"
              :label="major"
              :value="major"
            />
          </el-select>
        </el-form-item>
        
        <el-form-item v-if="batchForm.action === 'update_profile'" label="年级">
          <el-select v-model="batchForm.data.grade" placeholder="选择年级" clearable>
            <el-option
              v-for="grade in grades"
              :key="grade"
              :label="grade"
              :value="grade"
            />
          </el-select>
        </el-form-item>
      </el-form>
      
      <template #footer>
        <el-button @click="batchOperationVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmBatchOperation" :loading="batchLoading">
          确认操作
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { userApi } from '@/api/admin'
import { User, Check, Lock, TrendCharts, Download, Operation, Search } from '@element-plus/icons-vue'

// 数据状态
const loading = ref(false)
const users = ref([])
const userStats = ref({})
const majors = ref([])
const grades = ref([])
const selectedUsers = ref([])

// 分页
const pagination = reactive({
  page: 1,
  limit: 20,
  total: 0
})

// 搜索表单
const searchForm = reactive({
  search: '',
  status: '',
  major: '',
  grade: ''
})

// 用户详情对话框
const userDetailVisible = ref(false)
const selectedUser = ref(null)

// 批量操作对话框
const batchOperationVisible = ref(false)
const batchLoading = ref(false)
const batchForm = reactive({
  action: '',
  data: {}
})

// 加载用户列表
const loadUsers = async () => {
  try {
    loading.value = true
    const params = {
      page: pagination.page,
      limit: pagination.limit,
      ...searchForm
    }
    
    const response = await userApi.getUsers(params)
    console.log('用户数据响应:', response) // 添加调试日志
    
    if (response.data && response.data.students) {
      users.value = response.data.students
      userStats.value = response.data.stats || {}
      pagination.total = response.data.total || 0
    } else {
      console.error('响应数据格式错误:', response)
      ElMessage.error('后端返回数据格式错误')
    }
  } catch (error) {
    console.error('加载用户列表失败:', error)
    ElMessage.error(`加载用户列表失败: ${error.message}`)
  } finally {
    loading.value = false
  }
}

// 加载基础数据
const loadBaseData = async () => {
  try {
    const [majorsRes, gradesRes] = await Promise.all([
      userApi.getMajors(),
      userApi.getGrades()
    ])
    
    majors.value = majorsRes.data.majors
    grades.value = gradesRes.data.grades
  } catch (error) {
    console.error('加载基础数据失败:', error)
  }
}

// 搜索
const handleSearch = () => {
  pagination.page = 1
  loadUsers()
}

// 重置搜索
const resetSearch = () => {
  Object.keys(searchForm).forEach(key => {
    searchForm[key] = ''
  })
  handleSearch()
}

// 分页处理
const handleSizeChange = (size) => {
  pagination.limit = size
  pagination.page = 1
  loadUsers()
}

const handleCurrentChange = (page) => {
  pagination.page = page
  loadUsers()
}

// 选择处理
const handleSelectionChange = (selection) => {
  selectedUsers.value = selection
}

// 查看用户详情
const handleViewUser = async (user) => {
  try {
    const response = await userApi.getUserDetail(user.id)
    selectedUser.value = response.data.student
    userDetailVisible.value = true
  } catch (error) {
    console.error('获取用户详情失败:', error)
    ElMessage.error('获取用户详情失败')
  }
}

// 切换用户状态
const handleToggleStatus = async (user) => {
  try {
    const newStatus = user.status === 'active' ? 'locked' : 'active'
    const action = newStatus === 'active' ? '解锁' : '锁定'
    
    await ElMessageBox.confirm(`确定要${action}用户 ${user.profile.name} 吗？`, '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    await userApi.updateUserStatus(user.id, { status: newStatus })
    ElMessage.success(`${action}成功`)
    loadUsers()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('更新用户状态失败:', error)
      ElMessage.error('更新用户状态失败')
    }
  }
}

// 重置密码
const handleResetPassword = async (user) => {
  try {
    await ElMessageBox.confirm(`确定要重置用户 ${user.profile.name} 的密码吗？`, '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    await userApi.resetUserPassword(user.id)
    ElMessage.success('密码重置成功')
  } catch (error) {
    if (error !== 'cancel') {
      console.error('重置密码失败:', error)
      ElMessage.error('重置密码失败')
    }
  }
}

// 导出数据
const handleExport = async () => {
  try {
    const params = { ...searchForm }
    const response = await userApi.exportUsers(params)
    
    // 创建下载链接
    const blob = new Blob([response.data], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `users_${new Date().toISOString().split('T')[0]}.csv`
    link.click()
    window.URL.revokeObjectURL(url)
    
    ElMessage.success('导出成功')
  } catch (error) {
    console.error('导出失败:', error)
    ElMessage.error('导出失败')
  }
}

// 批量操作
const handleBatchOperation = () => {
  if (selectedUsers.value.length === 0) {
    ElMessage.warning('请先选择用户')
    return
  }
  
  batchForm.action = ''
  batchForm.data = {}
  batchOperationVisible.value = true
}

// 确认批量操作
const confirmBatchOperation = async () => {
  if (!batchForm.action) {
    ElMessage.warning('请选择操作类型')
    return
  }
  
  try {
    batchLoading.value = true
    
    const userIds = selectedUsers.value.map(user => user.id)
    const response = await userApi.batchOperation({
      action: batchForm.action,
      userIds,
      data: batchForm.data
    })
    
    ElMessage.success(response.data.message)
    batchOperationVisible.value = false
    loadUsers()
  } catch (error) {
    console.error('批量操作失败:', error)
    ElMessage.error('批量操作失败')
  } finally {
    batchLoading.value = false
  }
}

// 工具函数
const formatTime = (timestamp) => {
  if (!timestamp) return '-'
  return new Date(timestamp).toLocaleString('zh-CN')
}

const getActivityType = (action) => {
  const types = {
    login: 'primary',
    course_view: 'success',
    plan_create: 'warning'
  }
  return types[action] || 'info'
}

onMounted(() => {
  loadUsers()
  loadBaseData()
})
</script>

<style scoped>
.learning-profile,
.recent-activities {
  margin-top: 20px;
}

.learning-profile h4,
.recent-activities h4 {
  margin-bottom: 15px;
  color: #303133;
  font-size: 16px;
  font-weight: 600;
}

.user-detail {
  max-height: 600px;
  overflow-y: auto;
}
</style> 