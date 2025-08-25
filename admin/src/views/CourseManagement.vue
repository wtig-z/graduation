<template>
  <div class="course-management">
    <!-- 页面头部 -->
    <div class="page-header">
      <h1 class="page-title">课程管理</h1>
      <p class="page-subtitle">管理课程信息与状态</p>
    </div>

    <!-- 统计卡片 -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon">
          <el-icon size="48" color="#409eff"><Document /></el-icon>
        </div>
        <div class="stat-value">{{ courseStats.total || 0 }}</div>
        <div class="stat-label">总课程数</div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon">
          <el-icon size="48" color="#67c23a"><Check /></el-icon>
        </div>
        <div class="stat-value">{{ courseStats.byStatus?.online || 0 }}</div>
        <div class="stat-label">已上线</div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon">
          <el-icon size="48" color="#e6a23c"><Clock /></el-icon>
        </div>
        <div class="stat-value">{{ courseStats.byStatus?.draft || 0 }}</div>
        <div class="stat-label">草稿状态</div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon">
          <el-icon size="48" color="#f56c6c"><User /></el-icon>
        </div>
        <div class="stat-value">{{ courseStats.totalStudents || 0 }}</div>
        <div class="stat-label">总学生数</div>
      </div>
    </div>

    <!-- 课程列表 -->
    <div class="content-card">
      <div class="card-header">
        <div class="card-title">课程列表</div>
        <div class="action-buttons">
          <el-button type="primary" @click="handleCreateCourse">
            <el-icon><Plus /></el-icon>
            新建课程
          </el-button>
          <el-button type="success" @click="handleExport">
            <el-icon><Download /></el-icon>
            导出数据
          </el-button>
        </div>
      </div>
      
      <div class="card-body">
        <!-- 搜索工具栏 -->
        <div class="table-toolbar">
          <div class="search-box">
            <el-input
              v-model="searchForm.search"
              placeholder="搜索课程名称、教师、描述"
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
              placeholder="课程状态"
              clearable
              style="width: 120px"
              @change="handleSearch"
            >
              <el-option label="全部" value="" />
              <el-option label="已上线" value="online" />
              <el-option label="已下线" value="offline" />
              <el-option label="草稿" value="draft" />
            </el-select>
            
            <el-select
              v-model="searchForm.type"
              placeholder="课程类型"
              clearable
              style="width: 120px"
              @change="handleSearch"
            >
              <el-option label="全部" value="" />
              <el-option label="必修" value="required" />
              <el-option label="选修" value="elective" />
            </el-select>
            
            <el-select
              v-model="searchForm.semester"
              placeholder="学期"
              clearable
              style="width: 120px"
              @change="handleSearch"
            >
              <el-option label="全部" value="" />
              <el-option label="2023-1" value="2023-1" />
              <el-option label="2023-2" value="2023-2" />
              <el-option label="2024-1" value="2024-1" />
            </el-select>
            
            <el-select
              v-model="searchForm.category"
              placeholder="分类"
              clearable
              style="width: 120px"
              @change="handleSearch"
            >
              <el-option label="全部" value="" />
              <el-option label="数学基础" value="数学基础" />
              <el-option label="编程基础" value="编程基础" />
              <el-option label="算法基础" value="算法基础" />
              <el-option label="人工智能" value="人工智能" />
            </el-select>
          </div>
          
          <div class="action-buttons">
            <el-button @click="resetSearch">重置</el-button>
            <el-button type="primary" @click="handleSearch">搜索</el-button>
          </div>
        </div>

        <!-- 课程表格 -->
        <el-table
          v-loading="loading"
          :data="courses"
          style="width: 100%"
        >
          <el-table-column prop="name" label="课程名称" min-width="150" />
          <el-table-column prop="type" label="类型" width="80">
            <template #default="{ row }">
              <el-tag :type="row.type === 'required' ? 'danger' : 'success'" size="small">
                {{ row.type === 'required' ? '必修' : '选修' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="credits" label="学分" width="80" />
          <el-table-column prop="semester" label="学期" width="100" />
          <el-table-column prop="teacher" label="教师" width="100" />
          <el-table-column prop="status" label="状态" width="100">
            <template #default="{ row }">
              <el-tag
                :type="getStatusType(row.status)"
                class="status-tag"
                :class="`status-${row.status}`"
              >
                {{ getStatusText(row.status) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="currentStudents" label="学生数" width="100">
            <template #default="{ row }">
              {{ row.currentStudents }}/{{ row.maxStudents }}
            </template>
          </el-table-column>
          <el-table-column prop="updatedAt" label="更新时间" width="160">
            <template #default="{ row }">
              {{ formatTime(row.updatedAt) }}
            </template>
          </el-table-column>
          
          <el-table-column label="操作" width="200" fixed="right">
            <template #default="{ row }">
              <el-button
                size="small"
                @click="handleViewCourse(row)"
              >
                查看
              </el-button>
              <el-button
                size="small"
                type="primary"
                @click="handleEditCourse(row)"
              >
                编辑
              </el-button>
              <el-dropdown @command="(command) => handleCommand(command, row)">
                <el-button size="small">
                  更多<el-icon><ArrowDown /></el-icon>
                </el-button>
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item command="online" v-if="row.status !== 'online'">
                      上线
                    </el-dropdown-item>
                    <el-dropdown-item command="offline" v-if="row.status === 'online'">
                      下线
                    </el-dropdown-item>
                    <el-dropdown-item command="delete" divided>
                      删除
                    </el-dropdown-item>
                  </el-dropdown-menu>
                </template>
              </el-dropdown>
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

    <!-- 课程详情对话框 -->
    <el-dialog
      v-model="courseDetailVisible"
      title="课程详情"
      width="900px"
      :close-on-click-modal="false"
    >
      <div v-if="selectedCourse" class="course-detail">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="课程名称">{{ selectedCourse.name }}</el-descriptions-item>
          <el-descriptions-item label="课程类型">
            <el-tag :type="selectedCourse.type === 'required' ? 'danger' : 'success'">
              {{ selectedCourse.type === 'required' ? '必修' : '选修' }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="学分">{{ selectedCourse.credits }}</el-descriptions-item>
          <el-descriptions-item label="学期">{{ selectedCourse.semester }}</el-descriptions-item>
          <el-descriptions-item label="教师">{{ selectedCourse.teacher }}</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="getStatusType(selectedCourse.status)">
              {{ getStatusText(selectedCourse.status) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="分类">{{ selectedCourse.category }}</el-descriptions-item>
          <el-descriptions-item label="难度">{{ selectedCourse.difficulty }}</el-descriptions-item>
          <el-descriptions-item label="时长">{{ selectedCourse.duration }}</el-descriptions-item>
          <el-descriptions-item label="最大学生数">{{ selectedCourse.maxStudents }}</el-descriptions-item>
          <el-descriptions-item label="当前学生数">{{ selectedCourse.currentStudents }}</el-descriptions-item>
          <el-descriptions-item label="创建时间">{{ formatTime(selectedCourse.createdAt) }}</el-descriptions-item>
          <el-descriptions-item label="更新时间">{{ formatTime(selectedCourse.updatedAt) }}</el-descriptions-item>
        </el-descriptions>

        <div class="course-description">
          <h4>课程描述</h4>
          <p>{{ selectedCourse.description || '暂无描述' }}</p>
        </div>

        <div class="course-objectives">
          <h4>学习目标</h4>
          <p>{{ selectedCourse.objectives || '暂无学习目标' }}</p>
        </div>

        <div class="course-syllabus">
          <h4>课程大纲</h4>
          <el-timeline>
            <el-timeline-item
              v-for="item in selectedCourse.syllabus"
              :key="item.week"
              :timestamp="`第${item.week}周`"
            >
              <h5>{{ item.topic }}</h5>
              <p>{{ item.content }}</p>
            </el-timeline-item>
          </el-timeline>
        </div>

        <div class="course-assessment">
          <h4>考核方式</h4>
          <el-descriptions :column="3" border>
            <el-descriptions-item label="作业">{{ selectedCourse.assessment?.homework || 0 }}%</el-descriptions-item>
            <el-descriptions-item label="期中">{{ selectedCourse.assessment?.midterm || 0 }}%</el-descriptions-item>
            <el-descriptions-item label="期末">{{ selectedCourse.assessment?.final || 0 }}%</el-descriptions-item>
          </el-descriptions>
        </div>

        <div class="course-tags">
          <h4>标签</h4>
          <div class="tags-container">
            <el-tag
              v-for="tag in selectedCourse.tags"
              :key="tag"
              size="small"
              style="margin-right: 8px; margin-bottom: 8px;"
            >
              {{ tag }}
            </el-tag>
          </div>
        </div>
      </div>
    </el-dialog>

    <!-- 课程编辑对话框 -->
    <el-dialog
      v-model="courseEditVisible"
      :title="editingCourse ? '编辑课程' : '新建课程'"
      width="800px"
      :close-on-click-modal="false"
    >
      <el-form
        ref="courseFormRef"
        :model="courseForm"
        :rules="courseRules"
        label-width="100px"
      >
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="课程名称" prop="name">
              <el-input v-model="courseForm.name" placeholder="请输入课程名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="课程类型" prop="type">
              <el-select v-model="courseForm.type" placeholder="选择课程类型" style="width: 100%">
                <el-option label="必修" value="required" />
                <el-option label="选修" value="elective" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="学分" prop="credits">
              <el-input-number v-model="courseForm.credits" :min="1" :max="10" style="width: 100%" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="学期" prop="semester">
              <el-select v-model="courseForm.semester" placeholder="选择学期" style="width: 100%">
                <el-option label="2023-1" value="2023-1" />
                <el-option label="2023-2" value="2023-2" />
                <el-option label="2024-1" value="2024-1" />
                <el-option label="2024-2" value="2024-2" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="教师" prop="teacher">
              <el-input v-model="courseForm.teacher" placeholder="请输入教师姓名" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="分类" prop="category">
              <el-select v-model="courseForm.category" placeholder="选择分类" style="width: 100%">
                <el-option label="数学基础" value="数学基础" />
                <el-option label="编程基础" value="编程基础" />
                <el-option label="算法基础" value="算法基础" />
                <el-option label="人工智能" value="人工智能" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="难度" prop="difficulty">
              <el-select v-model="courseForm.difficulty" placeholder="选择难度" style="width: 100%">
                <el-option label="初级" value="初级" />
                <el-option label="中级" value="中级" />
                <el-option label="高级" value="高级" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="最大学生数" prop="maxStudents">
              <el-input-number v-model="courseForm.maxStudents" :min="1" :max="500" style="width: 100%" />
            </el-form-item>
          </el-col>
        </el-row>
        
        <el-form-item label="课程描述" prop="description">
          <el-input
            v-model="courseForm.description"
            type="textarea"
            :rows="3"
            placeholder="请输入课程描述"
          />
        </el-form-item>
        
        <el-form-item label="学习目标" prop="objectives">
          <el-input
            v-model="courseForm.objectives"
            type="textarea"
            :rows="3"
            placeholder="请输入学习目标"
          />
        </el-form-item>
        
        <el-form-item label="标签" prop="tags">
          <el-select
            v-model="courseForm.tags"
            multiple
            filterable
            allow-create
            placeholder="请选择或输入标签"
            style="width: 100%"
          >
            <el-option label="数学" value="数学" />
            <el-option label="基础" value="基础" />
            <el-option label="必修" value="必修" />
            <el-option label="编程" value="编程" />
            <el-option label="C语言" value="C语言" />
            <el-option label="数据结构" value="数据结构" />
            <el-option label="算法" value="算法" />
            <el-option label="AI" value="AI" />
            <el-option label="选修" value="选修" />
          </el-select>
        </el-form-item>
      </el-form>
      
      <template #footer>
        <el-button @click="courseEditVisible = false">取消</el-button>
        <el-button type="primary" @click="saveCourse" :loading="saveLoading">
          保存
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { courseApi } from '@/api/admin'
import { Document, Check, Clock, User, Plus, Download, Search, ArrowDown } from '@element-plus/icons-vue'

// 数据状态
const loading = ref(false)
const courses = ref([])
const courseStats = ref({})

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
  type: '',
  semester: '',
  category: ''
})

// 课程详情对话框
const courseDetailVisible = ref(false)
const selectedCourse = ref(null)

// 课程编辑对话框
const courseEditVisible = ref(false)
const editingCourse = ref(null)
const saveLoading = ref(false)
const courseFormRef = ref()

// 课程表单
const courseForm = reactive({
  name: '',
  type: '',
  credits: 3,
  semester: '',
  teacher: '',
  description: '',
  category: '',
  difficulty: '初级',
  maxStudents: 100,
  objectives: '',
  tags: []
})

// 表单验证规则
const courseRules = {
  name: [
    { required: true, message: '请输入课程名称', trigger: 'blur' }
  ],
  type: [
    { required: true, message: '请选择课程类型', trigger: 'change' }
  ],
  credits: [
    { required: true, message: '请输入学分', trigger: 'blur' }
  ],
  semester: [
    { required: true, message: '请选择学期', trigger: 'change' }
  ],
  teacher: [
    { required: true, message: '请输入教师姓名', trigger: 'blur' }
  ]
}

// 加载课程列表
const loadCourses = async () => {
  try {
    loading.value = true
    const params = {
      page: pagination.page,
      limit: pagination.limit,
      ...searchForm
    }
    
    const response = await courseApi.getCourses(params)
    courses.value = response.data.courses
    courseStats.value = response.data.stats
    pagination.total = response.data.total
  } catch (error) {
    console.error('加载课程列表失败:', error)
    ElMessage.error('加载课程列表失败')
  } finally {
    loading.value = false
  }
}

// 加载课程统计
const loadCourseStats = async () => {
  try {
    const response = await courseApi.getCourseStats()
    courseStats.value = response.data
  } catch (error) {
    console.error('加载课程统计失败:', error)
  }
}

// 搜索
const handleSearch = () => {
  pagination.page = 1
  loadCourses()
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
  loadCourses()
}

const handleCurrentChange = (page) => {
  pagination.page = page
  loadCourses()
}

// 查看课程详情
const handleViewCourse = async (course) => {
  try {
    const response = await courseApi.getCourseDetail(course.id)
    selectedCourse.value = response.data.course
    courseDetailVisible.value = true
  } catch (error) {
    console.error('获取课程详情失败:', error)
    ElMessage.error('获取课程详情失败')
  }
}

// 新建课程
const handleCreateCourse = () => {
  editingCourse.value = null
  resetCourseForm()
  courseEditVisible.value = true
}

// 编辑课程
const handleEditCourse = (course) => {
  editingCourse.value = course
  Object.keys(courseForm).forEach(key => {
    if (course[key] !== undefined) {
      courseForm[key] = course[key]
    }
  })
  courseEditVisible.value = true
}

// 重置课程表单
const resetCourseForm = () => {
  Object.keys(courseForm).forEach(key => {
    if (key === 'credits') {
      courseForm[key] = 3
    } else if (key === 'maxStudents') {
      courseForm[key] = 100
    } else if (key === 'difficulty') {
      courseForm[key] = '初级'
    } else if (key === 'tags') {
      courseForm[key] = []
    } else {
      courseForm[key] = ''
    }
  })
}

// 保存课程
const saveCourse = async () => {
  try {
    const valid = await courseFormRef.value.validate()
    if (!valid) return
    
    saveLoading.value = true
    
    if (editingCourse.value) {
      await courseApi.updateCourse(editingCourse.value.id, courseForm)
      ElMessage.success('课程更新成功')
    } else {
      await courseApi.createCourse(courseForm)
      ElMessage.success('课程创建成功')
    }
    
    courseEditVisible.value = false
    loadCourses()
  } catch (error) {
    console.error('保存课程失败:', error)
    ElMessage.error('保存课程失败')
  } finally {
    saveLoading.value = false
  }
}

// 处理命令
const handleCommand = async (command, course) => {
  try {
    switch (command) {
      case 'online':
        await courseApi.updateCourseStatus(course.id, { status: 'online' })
        ElMessage.success('课程上线成功')
        break
      case 'offline':
        await courseApi.updateCourseStatus(course.id, { status: 'offline' })
        ElMessage.success('课程下线成功')
        break
      case 'delete':
        await ElMessageBox.confirm(`确定要删除课程 ${course.name} 吗？`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
        
        await courseApi.deleteCourse(course.id)
        ElMessage.success('课程删除成功')
        break
    }
    
    loadCourses()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('操作失败:', error)
      ElMessage.error('操作失败')
    }
  }
}

// 导出数据
const handleExport = async () => {
  try {
    const params = { ...searchForm }
    const response = await courseApi.exportCourses(params)
    
    // 创建下载链接
    const blob = new Blob([response.data], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `courses_${new Date().toISOString().split('T')[0]}.csv`
    link.click()
    window.URL.revokeObjectURL(url)
    
    ElMessage.success('导出成功')
  } catch (error) {
    console.error('导出失败:', error)
    ElMessage.error('导出失败')
  }
}

// 工具函数
const formatTime = (timestamp) => {
  if (!timestamp) return '-'
  return new Date(timestamp).toLocaleString('zh-CN')
}

const getStatusType = (status) => {
  const types = {
    online: 'success',
    offline: 'danger',
    draft: 'warning'
  }
  return types[status] || 'info'
}

const getStatusText = (status) => {
  const texts = {
    online: '已上线',
    offline: '已下线',
    draft: '草稿'
  }
  return texts[status] || status
}

onMounted(() => {
  loadCourses()
  loadCourseStats()
})
</script>

<style scoped>
.course-description,
.course-objectives,
.course-syllabus,
.course-assessment,
.course-tags {
  margin-top: 20px;
}

.course-description h4,
.course-objectives h4,
.course-syllabus h4,
.course-assessment h4,
.course-tags h4 {
  margin-bottom: 15px;
  color: #303133;
  font-size: 16px;
  font-weight: 600;
}

.course-description p,
.course-objectives p {
  color: #606266;
  line-height: 1.6;
}

.course-syllabus h5 {
  margin: 0 0 8px 0;
  color: #303133;
  font-size: 14px;
  font-weight: 600;
}

.course-syllabus p {
  margin: 0;
  color: #606266;
  font-size: 13px;
}

.tags-container {
  display: flex;
  flex-wrap: wrap;
}

.course-detail {
  max-height: 600px;
  overflow-y: auto;
}
</style> 