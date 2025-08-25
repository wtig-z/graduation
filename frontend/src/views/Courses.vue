<template>
  <v-container fluid class="pa-4">
    <!-- 年轻化风格页面头部 -->
    <v-row class="mb-6">
      <v-col cols="12">
        <v-sheet rounded="xl" class="pa-6 modern-gradient shadow-strong glass-effect-enhanced">
          <div class="d-flex align-center justify-space-between">
            <div class="d-flex align-center">
              <v-avatar size="64" class="mr-4 glass-effect pulse">
                <v-icon size="32" color="white">mdi-book-open-variant</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold modern-text mb-2">课程记录</div>
                <div class="text-body-1 modern-subtitle">管理你的学习课程，追踪学习进度</div>
              </div>
            </div>
            <div class="d-flex align-center">
              <v-chip color="white" variant="outlined" class="mr-3 rounded-pill">
                <v-icon start size="small">mdi-text-box</v-icon>
                总课程：{{ courses.length }}
              </v-chip>
              <v-btn 
                icon 
                variant="text" 
                color="white" 
                class="glass-effect rounded-circle"
                @click="refreshCourses"
              >
                <v-icon>mdi-refresh</v-icon>
              </v-btn>
            </div>
          </div>
        </v-sheet>
      </v-col>
    </v-row>

    <!-- 小红书风格统计卡片 -->
    <v-row class="mb-6">
      <v-col cols="12" md="3" v-for="(stat, index) in courseStats" :key="stat.label">
        <v-card 
          elevation="0" 
          class="pa-4 rounded-xl shadow-soft border-gradient hover-lift card-stack" 
          :style="{ animationDelay: `${index * 0.1}s` }"
        >
          <div class="d-flex align-center">
            <v-avatar size="48" class="mr-3 gradient-bg glow">
              <v-icon color="white">{{ stat.icon }}</v-icon>
            </v-avatar>
            <div>
              <div class="text-h6 font-weight-bold text-gradient-animated">{{ stat.value }}</div>
              <div class="text-caption text-medium-emphasis">{{ stat.label }}</div>
            </div>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- 小红书风格课程表格 -->
    <v-card elevation="0" class="rounded-xl shadow-medium glass-effect-enhanced">
      <v-card-title class="text-subtitle-1 font-weight-bold text-gradient-animated pa-6">
        <v-icon color="primary" class="mr-2">mdi-table</v-icon>
        课程详情
      </v-card-title>
      <v-divider />
      
      <!-- 搜索和筛选区域 -->
      <div class="pa-4">
        <v-row>
          <v-col cols="12" md="4">
            <v-text-field
              v-model="searchQuery"
              prepend-inner-icon="mdi-magnify"
              label="搜索课程..."
              variant="outlined"
              density="comfortable"
              clearable
              class="rounded-lg"
            />
          </v-col>
          <v-col cols="12" md="3">
            <v-select
              v-model="filterType"
              :items="typeOptions"
              label="课程类型"
              variant="outlined"
              density="comfortable"
              clearable
              class="rounded-lg"
            />
          </v-col>
          <v-col cols="12" md="3">
            <v-select
              v-model="filterStatus"
              :items="statusOptions"
              label="学习状态"
              variant="outlined"
              density="comfortable"
              clearable
              class="rounded-lg"
            />
          </v-col>
          <v-col cols="12" md="2">
            <v-btn 
              color="primary" 
              variant="flat" 
              class="rounded-pill btn-primary"
              @click="applyFilters"
            >
              <v-icon start>mdi-filter</v-icon>
              筛选
            </v-btn>
          </v-col>
        </v-row>
      </div>

      <v-data-table 
        :headers="headers" 
        :items="filteredCourses" 
        density="comfortable" 
        class="elevation-0 rounded-xl" 
        :items-per-page="10"
        :search="searchQuery"
        loading-text="加载中..."
        no-data-text="暂无课程数据"
        no-results-text="没有找到匹配的课程"
      >
        <template #item.type="{ value }">
          <v-chip 
            :color="value==='required' ? 'primary' : 'success'" 
            size="small" 
            variant="flat" 
            class="rounded-pill glow"
          >
            {{ value==='required' ? '必修' : '选修' }}
          </v-chip>
        </template>
        <template #item.status="{ value }">
          <v-chip 
            :color="statusColor(value)" 
            size="small" 
            variant="flat" 
            class="rounded-pill glow"
          >
            {{ statusText(value) }}
          </v-chip>
        </template>
        <template #item.score="{ value }">
          <div v-if="value" class="d-flex align-center">
            <v-icon 
              :color="getScoreColor(value)" 
              size="small" 
              class="mr-1"
            >
              {{ getScoreIcon(value) }}
            </v-icon>
            <span :class="`text-${getScoreColor(value)} font-weight-medium`">
              {{ value }}
            </span>
          </div>
          <span v-else class="text-grey">-</span>
        </template>
        <template #item.actions="{ item }">
          <v-btn 
            icon 
            variant="text" 
            size="small" 
            color="primary"
            @click="viewCourse(item)"
            class="rounded-circle"
          >
            <v-icon>mdi-eye</v-icon>
          </v-btn>
        </template>
      </v-data-table>
    </v-card>

    <!-- 课程详情对话框 -->
    <v-dialog v-model="courseDialog" max-width="600" persistent>
      <v-card class="rounded-xl">
        <v-card-title class="text-h6 font-weight-bold text-gradient-animated pa-6">
          <v-icon color="primary" class="mr-2">mdi-book-open</v-icon>
          {{ selectedCourse?.name }}
        </v-card-title>
        
        <v-card-text v-if="selectedCourse" class="pa-6">
          <v-row>
            <v-col cols="6">
              <div class="text-subtitle-2 font-weight-bold text-gradient mb-2">课程类型</div>
              <v-chip 
                :color="selectedCourse.type==='required' ? 'primary' : 'success'" 
                variant="flat" 
                class="rounded-pill"
              >
                {{ selectedCourse.type==='required' ? '必修' : '选修' }}
              </v-chip>
            </v-col>
            <v-col cols="6">
              <div class="text-subtitle-2 font-weight-bold text-gradient mb-2">学分</div>
              <div class="text-body-1">{{ selectedCourse.credits }} 学分</div>
            </v-col>
            <v-col cols="6">
              <div class="text-subtitle-2 font-weight-bold text-gradient mb-2">学期</div>
              <div class="text-body-1">{{ selectedCourse.semester }}</div>
            </v-col>
            <v-col cols="6">
              <div class="text-subtitle-2 font-weight-bold text-gradient mb-2">状态</div>
              <v-chip 
                :color="statusColor(selectedCourse.status)" 
                variant="flat" 
                class="rounded-pill"
              >
                {{ statusText(selectedCourse.status) }}
              </v-chip>
            </v-col>
            <v-col cols="12" v-if="selectedCourse.score">
              <div class="text-subtitle-2 font-weight-bold text-gradient mb-2">成绩</div>
              <div class="d-flex align-center">
                <v-icon 
                  :color="getScoreColor(selectedCourse.score)" 
                  size="large" 
                  class="mr-2"
                >
                  {{ getScoreIcon(selectedCourse.score) }}
                </v-icon>
                <span :class="`text-h5 text-${getScoreColor(selectedCourse.score)} font-weight-bold`">
                  {{ selectedCourse.score }}
                </span>
              </div>
            </v-col>
          </v-row>
        </v-card-text>
        
        <v-card-actions class="pa-6">
          <v-spacer />
          <v-btn @click="courseDialog = false" variant="outlined" class="rounded-pill">关闭</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { coursesApi } from '@/api/courses'

const headers = [
  { title: '课程名称', key: 'name' },
  { title: '类型', key: 'type', width: 100 },
  { title: '学分', key: 'credits', width: 80 },
  { title: '学期', key: 'semester', width: 120 },
  { title: '状态', key: 'status', width: 100 },
  { title: '成绩', key: 'score', width: 80 },
  { title: '操作', key: 'actions', width: 80, sortable: false }
]

const courses = ref([])
const searchQuery = ref('')
const filterType = ref('')
const filterStatus = ref('')
const courseDialog = ref(false)
const selectedCourse = ref(null)

const typeOptions = [
  { title: '必修', value: 'required' },
  { title: '选修', value: 'elective' }
]

const statusOptions = [
  { title: '已完成', value: 'completed' },
  { title: '进行中', value: 'in_progress' },
  { title: '未开始', value: 'not_started' }
]

// 计算课程统计
const courseStats = computed(() => [
  { 
    label: '总课程数', 
    value: courses.value.length, 
    icon: 'mdi-text-box-outline' 
  },
  { 
    label: '必修课程', 
    value: courses.value.filter(c => c.type === 'required').length, 
    icon: 'mdi-book-check' 
  },
  { 
    label: '已完成', 
    value: courses.value.filter(c => c.status === 'completed').length, 
    icon: 'mdi-check-decagram' 
  },
  { 
    label: '进行中', 
    value: courses.value.filter(c => c.status === 'in_progress').length, 
    icon: 'mdi-progress-clock' 
  }
])

// 过滤后的课程
const filteredCourses = computed(() => {
  let filtered = courses.value
  
  if (filterType.value) {
    filtered = filtered.filter(c => c.type === filterType.value)
  }
  
  if (filterStatus.value) {
    filtered = filtered.filter(c => c.status === filterStatus.value)
  }
  
  return filtered
})

const statusColor = s => ({ completed: 'success', in_progress: 'warning', not_started: 'grey' }[s] || 'grey')
const statusText = s => ({ completed: '已完成', in_progress: '进行中', not_started: '未开始' }[s] || '-')

const getScoreColor = (score) => {
  if (score >= 90) return 'success'
  if (score >= 80) return 'info'
  if (score >= 70) return 'warning'
  return 'error'
}

const getScoreIcon = (score) => {
  if (score >= 90) return 'mdi-star'
  if (score >= 80) return 'mdi-thumb-up'
  if (score >= 70) return 'mdi-check'
  return 'mdi-alert'
}

const viewCourse = (course) => {
  selectedCourse.value = course
  courseDialog.value = true
}

const applyFilters = () => {
  // 筛选逻辑已通过计算属性实现
}

const refreshCourses = async () => {
  try {
    const { data } = await coursesApi.getCourses()
    courses.value = data.courses || []
  } catch (error) {
    console.error('刷新课程失败:', error)
  }
}

onMounted(async () => {
  try { 
    const { data } = await coursesApi.getCourses()
    courses.value = data.courses || []
  } catch (error) {
    console.error('加载课程失败:', error)
  }
})
</script>

<style scoped>
/* 渐变文字动画 */
.text-gradient-animated {
  background: linear-gradient(45deg, #ff2442, #ff6b9d, #ff9f43, #ff2442);
  background-size: 300% 300%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: gradient-shift 3s ease infinite;
}

@keyframes gradient-shift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

/* 年轻化现代风格 */
.modern-gradient {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
  position: relative;
  overflow: hidden;
}

.modern-gradient::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(45deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%);
  z-index: 1;
}

.modern-gradient > * {
  position: relative;
  z-index: 2;
}

.modern-text {
  color: #ffffff;
  text-shadow: 0 2px 4px rgba(0,0,0,0.1);
  background: linear-gradient(45deg, #ffffff, #f8f9ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.modern-subtitle {
  color: rgba(255, 255, 255, 0.9);
  text-shadow: 0 1px 2px rgba(0,0,0,0.1);
}

/* 卡片堆叠效果 */
.card-stack::before,
.card-stack::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: inherit;
  border-radius: inherit;
  z-index: -1;
  opacity: 0.3;
}

.card-stack::before {
  transform: translateY(4px) scale(0.98);
}

.card-stack::after {
  transform: translateY(8px) scale(0.96);
}

/* 光晕效果 */
.glow {
  position: relative;
}

.glow::before {
  content: '';
  position: absolute;
  top: -2px;
  left: -2px;
  right: -2px;
  bottom: -2px;
  background: linear-gradient(45deg, #ff2442, #ff6b9d, #ff9f43, #ff2442);
  border-radius: inherit;
  z-index: -1;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.glow:hover::before {
  opacity: 1;
}

/* 脉冲动画 */
.pulse {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
}

/* 悬浮效果 */
.hover-lift {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.hover-lift:hover {
  transform: translateY(-8px);
  box-shadow: 0 16px 48px rgba(255, 36, 66, 0.2);
}

/* 按钮样式 */
.btn-primary {
  background: linear-gradient(45deg, #ff2442, #ff6b9d) !important;
  border: none !important;
  box-shadow: 0 4px 16px rgba(255, 36, 66, 0.3) !important;
  transition: all 0.3s ease !important;
}

.btn-primary:hover {
  transform: translateY(-2px) !important;
  box-shadow: 0 6px 20px rgba(255, 36, 66, 0.4) !important;
}
</style> 