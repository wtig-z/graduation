<template>
  <v-container fluid class="pa-4">
    <!-- 年轻化风格页面头部 -->
    <v-row class="mb-6">
      <v-col cols="12">
        <v-sheet rounded="xl" class="pa-6 modern-gradient shadow-strong glass-effect-enhanced">
          <div class="d-flex align-center justify-space-between">
            <div class="d-flex align-center">
              <v-avatar size="64" class="mr-4 glass-effect pulse">
                <v-icon size="32" color="white">mdi-calendar-check</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold modern-text mb-2">学习计划</div>
                <div class="text-body-1 modern-subtitle">制定目标，追踪进度，实现学习梦想</div>
              </div>
            </div>
            <div class="d-flex align-center">
              <v-chip color="white" variant="outlined" class="mr-3 rounded-pill">
                <v-icon start size="small">mdi-target</v-icon>
                总计划：{{ plans.length }}
              </v-chip>
              <v-btn 
                icon 
                variant="text" 
                color="white" 
                class="glass-effect rounded-circle"
                @click="refreshPlans"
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
      <v-col cols="12" md="3" v-for="(stat, index) in planStats" :key="stat.label">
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

    <!-- 小红书风格进度概览 -->
    <v-row class="mb-6">
      <v-col cols="12">
        <v-card elevation="0" class="pa-6 rounded-xl shadow-medium glass-effect-enhanced">
          <div class="text-h6 font-weight-bold text-gradient-animated mb-5 d-flex align-center">
            <v-icon color="primary" class="mr-2">mdi-chart-line</v-icon>
            整体进度概览
          </div>
          <v-row>
            <v-col cols="12" md="4" class="text-center">
              <v-progress-circular
                :model-value="overallProgress"
                :color="getProgressColor(overallProgress)"
                size="120"
                width="12"
                class="mb-3"
              >
                <span class="text-h5 font-weight-bold">{{ overallProgress }}%</span>
              </v-progress-circular>
              <div class="text-body-1 font-weight-medium">总体完成度</div>
            </v-col>
            <v-col cols="12" md="8">
              <div class="d-flex align-center justify-space-between mb-3">
                <div class="text-body-2">已完成计划</div>
                <div class="text-body-2 font-weight-medium">{{ completedPlans.length }}/{{ plans.length }}</div>
              </div>
              <v-progress-linear
                :model-value="(completedPlans.length / plans.length) * 100"
                height="10"
                rounded
                color="success"
                class="rounded-pill mb-4"
              />
              
              <div class="d-flex align-center justify-space-between mb-3">
                <div class="text-body-2">进行中计划</div>
                <div class="text-body-2 font-weight-medium">{{ inProgressPlans.length }}</div>
              </div>
              <v-progress-linear
                :model-value="(inProgressPlans.length / plans.length) * 100"
                height="10"
                rounded
                color="warning"
                class="rounded-pill"
              />
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>

    <!-- 小红书风格计划表格 -->
    <v-card elevation="0" class="rounded-xl shadow-medium glass-effect-enhanced">
      <v-card-title class="text-subtitle-1 font-weight-bold text-gradient-animated pa-6">
        <v-icon color="primary" class="mr-2">mdi-table</v-icon>
        计划详情
      </v-card-title>
      <v-divider />
      
      <!-- 搜索和筛选区域 -->
      <div class="pa-4">
        <v-row>
          <v-col cols="12" md="4">
            <v-text-field
              v-model="searchQuery"
              prepend-inner-icon="mdi-magnify"
              label="搜索计划..."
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
              label="计划状态"
              variant="outlined"
              density="comfortable"
              clearable
              class="rounded-lg"
            />
          </v-col>
          <v-col cols="12" md="3">
            <v-select
              v-model="filterPriority"
              :items="priorityOptions"
              label="优先级"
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
        :items="filteredPlans" 
        density="comfortable" 
        class="elevation-0 rounded-xl"
        :search="searchQuery"
        loading-text="加载中..."
        no-data-text="暂无学习计划"
        no-results-text="没有找到匹配的计划"
      >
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
        <template #item.progress="{ value }">
          <div class="d-flex align-center">
            <v-progress-linear 
              :model-value="value" 
              height="8" 
              rounded 
              :color="getProgressColor(value)" 
              class="rounded-pill mr-3"
            />
            <span class="text-caption font-weight-medium">{{ value }}%</span>
          </div>
        </template>
        <template #item.actions="{ item }">
          <div class="d-flex">
            <v-btn 
              icon 
              variant="text" 
              size="small" 
              color="primary"
              @click="viewPlan(item)"
              class="rounded-circle mr-1"
            >
              <v-icon>mdi-eye</v-icon>
            </v-btn>
            <v-btn 
              icon 
              variant="text" 
              size="small" 
              color="success"
              @click="editPlan(item)"
              class="rounded-circle"
            >
              <v-icon>mdi-pencil</v-icon>
            </v-btn>
          </div>
        </template>
      </v-data-table>
    </v-card>

    <!-- 计划详情对话框 -->
    <v-dialog v-model="planDialog" max-width="700" persistent>
      <v-card class="rounded-xl">
        <v-card-title class="text-h6 font-weight-bold text-gradient-animated pa-6">
          <v-icon color="primary" class="mr-2">mdi-calendar-check</v-icon>
          {{ selectedPlan?.title }}
        </v-card-title>
        
        <v-card-text v-if="selectedPlan" class="pa-6">
          <v-row>
            <v-col cols="6">
              <div class="text-subtitle-2 font-weight-bold text-gradient mb-2">计划状态</div>
              <v-chip 
                :color="statusColor(selectedPlan.status)" 
                variant="flat" 
                class="rounded-pill"
              >
                {{ statusText(selectedPlan.status) }}
              </v-chip>
            </v-col>
            <v-col cols="6">
              <div class="text-subtitle-2 font-weight-bold text-gradient mb-2">优先级</div>
              <v-chip 
                :color="getPriorityColor(selectedPlan.priority)" 
                variant="flat" 
                class="rounded-pill"
              >
                {{ getPriorityText(selectedPlan.priority) }}
              </v-chip>
            </v-col>
            <v-col cols="12">
              <div class="text-subtitle-2 font-weight-bold text-gradient mb-2">计划描述</div>
              <div class="text-body-1">{{ selectedPlan.description || '暂无描述' }}</div>
            </v-col>
            <v-col cols="12">
              <div class="text-subtitle-2 font-weight-bold text-gradient mb-2">完成进度</div>
              <v-progress-linear 
                :model-value="selectedPlan.progress" 
                height="12" 
                rounded 
                :color="getProgressColor(selectedPlan.progress)" 
                class="rounded-pill mb-2"
              />
              <div class="text-caption text-medium-emphasis text-right">
                {{ selectedPlan.progress }}% 完成
              </div>
            </v-col>
            <v-col cols="6" v-if="selectedPlan.deadline">
              <div class="text-subtitle-2 font-weight-bold text-gradient mb-2">截止日期</div>
              <div class="text-body-1">{{ selectedPlan.deadline }}</div>
            </v-col>
            <v-col cols="6" v-if="selectedPlan.createdAt">
              <div class="text-subtitle-2 font-weight-bold text-gradient mb-2">创建时间</div>
              <div class="text-body-1">{{ selectedPlan.createdAt }}</div>
            </v-col>
          </v-row>
        </v-card-text>
        
        <v-card-actions class="pa-6">
          <v-spacer />
          <v-btn @click="planDialog = false" variant="outlined" class="rounded-pill">关闭</v-btn>
          <v-btn 
            color="primary" 
            @click="editPlan(selectedPlan)"
            class="rounded-pill btn-primary"
          >
            <v-icon start>mdi-pencil</v-icon>
            编辑计划
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { planApi } from '@/api/plan'

const headers = [
  { title: '计划', key: 'title' },
  { title: '类型', key: 'type', width: 120 },
  { title: '状态', key: 'status', width: 120 },
  { title: '进度', key: 'progress', width: 220 },
  { title: '操作', key: 'actions', width: 120, sortable: false }
]

const plans = ref([])
const searchQuery = ref('')
const filterStatus = ref('')
const filterPriority = ref('')
const planDialog = ref(false)
const selectedPlan = ref(null)

const statusOptions = [
  { title: '已完成', value: 'completed' },
  { title: '进行中', value: 'in_progress' },
  { title: '未开始', value: 'not_started' },
  { title: '已暂停', value: 'paused' }
]

const priorityOptions = [
  { title: '高', value: 'high' },
  { title: '中', value: 'medium' },
  { title: '低', value: 'low' }
]

// 计算计划统计
const planStats = computed(() => [
  { 
    label: '总计划数', 
    value: plans.value.length, 
    icon: 'mdi-text-box-outline' 
  },
  { 
    label: '已完成', 
    value: plans.value.filter(p => p.status === 'completed').length, 
    icon: 'mdi-check-decagram' 
  },
  { 
    label: '进行中', 
    value: plans.value.filter(p => p.status === 'in_progress').length, 
    icon: 'mdi-progress-clock' 
  },
  { 
    label: '平均进度', 
    value: `${Math.round(plans.value.reduce((sum, p) => sum + (p.progress || 0), 0) / plans.value.length) || 0}%`, 
    icon: 'mdi-chart-line' 
  }
])

// 计算整体进度
const overallProgress = computed(() => {
  if (plans.value.length === 0) return 0
  return Math.round(plans.value.reduce((sum, p) => sum + (p.progress || 0), 0) / plans.value.length)
})

// 已完成和进行中的计划
const completedPlans = computed(() => plans.value.filter(p => p.status === 'completed'))
const inProgressPlans = computed(() => plans.value.filter(p => p.status === 'in_progress'))

// 过滤后的计划
const filteredPlans = computed(() => {
  let filtered = plans.value
  
  if (filterStatus.value) {
    filtered = filtered.filter(p => p.status === filterStatus.value)
  }
  
  if (filterPriority.value) {
    filtered = filtered.filter(p => p.priority === filterPriority.value)
  }
  
  return filtered
})

const statusColor = s => ({ completed: 'success', in_progress: 'warning', not_started: 'grey', paused: 'error' }[s] || 'grey')
const statusText = s => ({ completed: '已完成', in_progress: '进行中', not_started: '未开始', paused: '已暂停' }[s] || '-')

const getPriorityColor = (priority) => {
  const colors = {
    high: 'error',
    medium: 'warning',
    low: 'success'
  }
  return colors[priority] || 'grey'
}

const getPriorityText = (priority) => {
  const texts = {
    high: '高',
    medium: '中',
    low: '低'
  }
  return texts[priority] || priority
}

const getProgressColor = (progress) => {
  if (progress >= 80) return 'success'
  if (progress >= 50) return 'warning'
  return 'error'
}

const viewPlan = (plan) => {
  selectedPlan.value = plan
  planDialog.value = true
}

const editPlan = (plan) => {
  // 这里可以添加编辑计划的逻辑
  console.log('编辑计划:', plan)
}

const applyFilters = () => {
  // 筛选逻辑已通过计算属性实现
}

const refreshPlans = async () => {
  try {
    const { data } = await planApi.getPlans()
    plans.value = data.plans || []
  } catch (error) {
    console.error('刷新计划失败:', error)
  }
}

onMounted(async () => {
  try { 
    const { data } = await planApi.getPlans()
    plans.value = data.plans || []
  } catch (error) {
    console.error('加载计划失败:', error)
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