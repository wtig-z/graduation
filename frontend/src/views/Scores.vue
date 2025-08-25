<template>
  <v-container fluid class="pa-4">
    <!-- 年轻化风格页面头部 -->
    <v-row class="mb-6">
      <v-col cols="12">
        <v-sheet rounded="xl" class="pa-6 modern-gradient shadow-strong glass-effect-enhanced">
          <div class="d-flex align-center justify-space-between">
            <div class="d-flex align-center">
              <v-avatar size="64" class="mr-4 glass-effect pulse">
                <v-icon size="32" color="white">mdi-chart-line</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold modern-text mb-2">成绩诊断</div>
                <div class="text-body-1 modern-subtitle">分析你的学习表现，发现提升空间</div>
              </div>
            </div>
            <div class="d-flex align-center">
              <v-chip color="white" variant="outlined" class="mr-3 rounded-pill">
                <v-icon start size="small">mdi-star</v-icon>
                平均分：{{ avgScore }}
              </v-chip>
              <v-btn 
                icon 
                variant="text" 
                color="white" 
                class="glass-effect rounded-circle"
                @click="refreshScores"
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
      <v-col cols="12" md="3" v-for="(stat, index) in scoreStats" :key="stat.label">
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

    <!-- 小红书风格图表区域 -->
    <v-row class="mb-6">
      <v-col cols="12" md="6">
        <v-card elevation="0" class="pa-4 rounded-xl shadow-medium glass-effect-enhanced">
          <div class="text-h6 font-weight-bold text-gradient-animated mb-4 d-flex align-center">
            <v-icon color="primary" class="mr-2">mdi-chart-pie</v-icon>
            成绩分布
          </div>
          <div class="text-center pa-8">
            <v-progress-circular
              :model-value="avgScore"
              :color="getScoreColor(avgScore)"
              size="120"
              width="12"
              class="mb-4"
            >
              <span class="text-h5 font-weight-bold">{{ avgScore }}</span>
            </v-progress-circular>
            <div class="text-body-2 text-medium-emphasis">总体表现</div>
          </div>
        </v-card>
      </v-col>
      
      <v-col cols="12" md="6">
        <v-card elevation="0" class="pa-4 rounded-xl shadow-medium glass-effect-enhanced">
          <div class="text-h6 font-weight-bold text-gradient-animated mb-4 d-flex align-center">
            <v-icon color="primary" class="mr-2">mdi-trending-up</v-icon>
            成绩趋势
          </div>
          <div class="d-flex align-center justify-space-between mb-3">
            <div class="text-body-2">本学期</div>
            <v-chip :color="getTrendColor(scoreTrend)" size="small" variant="flat" class="rounded-pill">
              {{ scoreTrend > 0 ? '+' : '' }}{{ scoreTrend }}%
            </v-chip>
          </div>
          <v-progress-linear
            :model-value="Math.abs(scoreTrend)"
            :color="getTrendColor(scoreTrend)"
            height="8"
            rounded
            class="rounded-pill"
          />
          <div class="text-caption text-medium-emphasis mt-2">
            {{ scoreTrend > 0 ? '相比上学期有所提升' : '相比上学期有所下降' }}
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- 小红书风格成绩表格 -->
    <v-card elevation="0" class="rounded-xl shadow-medium glass-effect-enhanced">
      <v-card-title class="text-subtitle-1 font-weight-bold text-gradient-animated pa-6">
        <v-icon color="primary" class="mr-2">mdi-table</v-icon>
        成绩详情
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
              v-model="filterSemester"
              :items="semesterOptions"
              label="学期"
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
        :items="filteredScores" 
        density="comfortable" 
        class="elevation-0 rounded-xl" 
        :items-per-page="10"
        :search="searchQuery"
        loading-text="加载中..."
        no-data-text="暂无成绩数据"
        no-results-text="没有找到匹配的成绩"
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
            @click="viewScore(item)"
            class="rounded-circle"
          >
            <v-icon>mdi-eye</v-icon>
          </v-btn>
        </template>
      </v-data-table>
    </v-card>

    <!-- 成绩详情对话框 -->
    <v-dialog v-model="scoreDialog" max-width="600" persistent>
      <v-card class="rounded-xl">
        <v-card-title class="text-h6 font-weight-bold text-gradient-animated pa-6">
          <v-icon color="primary" class="mr-2">mdi-chart-line</v-icon>
          {{ selectedScore?.courseName }}
        </v-card-title>
        
        <v-card-text v-if="selectedScore" class="pa-6">
          <v-row>
            <v-col cols="6">
              <div class="text-subtitle-2 font-weight-bold text-gradient mb-2">课程类型</div>
              <v-chip 
                :color="selectedScore.type==='required' ? 'primary' : 'success'"
                variant="flat" 
                class="rounded-pill"
              >
                {{ selectedScore.type==='required' ? '必修' : '选修' }}
              </v-chip>
            </v-col>
            <v-col cols="6">
              <div class="text-subtitle-2 font-weight-bold text-gradient mb-2">学期</div>
              <div class="text-body-1">{{ selectedScore.semester }}</div>
            </v-col>
            <v-col cols="12" v-if="selectedScore.score">
              <div class="text-subtitle-2 font-weight-bold text-gradient mb-2">成绩</div>
              <div class="d-flex align-center">
                <v-icon 
                  :color="getScoreColor(selectedScore.score)" 
                  size="large" 
                  class="mr-2"
                >
                  {{ getScoreIcon(selectedScore.score) }}
                </v-icon>
                <span :class="`text-h5 text-${getScoreColor(selectedScore.score)} font-weight-bold`">
                  {{ selectedScore.score }}
                </span>
              </div>
              <div class="text-caption text-medium-emphasis mt-2">
                {{ getScoreComment(selectedScore.score) }}
              </div>
            </v-col>
          </v-row>
        </v-card-text>
        
        <v-card-actions class="pa-6">
          <v-spacer />
          <v-btn @click="scoreDialog = false" variant="outlined" class="rounded-pill">关闭</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { scoresApi } from '@/api/scores'

const headers = [
  { title: '课程', key: 'courseName' },
  { title: '学期', key: 'semester', width: 120 },
  { title: '类型', key: 'type', width: 100 },
  { title: '成绩', key: 'score', width: 100 },
  { title: '操作', key: 'actions', width: 80, sortable: false }
]

const scores = ref([])
const searchQuery = ref('')
const filterSemester = ref('')
const filterType = ref('')
const scoreDialog = ref(false)
const selectedScore = ref(null)

const semesterOptions = ['2024春季', '2023秋季', '2023春季', '2022秋季']
const typeOptions = [
  { title: '必修', value: 'required' },
  { title: '选修', value: 'elective' }
]

// 计算成绩统计
const avgScore = computed(() => {
  const list = scores.value.filter(s => s.status === 'completed' && s.score)
  if (!list.length) return 0
  return Math.round(list.reduce((a, b) => a + (b.score || 0), 0) / list.length)
})

const scoreStats = computed(() => [
  { 
    label: '总课程数', 
    value: scores.value.length, 
    icon: 'mdi-text-box-outline' 
  },
  { 
    label: '已完成', 
    value: scores.value.filter(s => s.status === 'completed').length, 
    icon: 'mdi-check-decagram' 
  },
  { 
    label: '平均分', 
    value: avgScore.value, 
    icon: 'mdi-star' 
  },
  { 
    label: '优秀率', 
    value: `${Math.round((scores.value.filter(s => s.score >= 90).length / scores.value.filter(s => s.score).length) * 100) || 0}%`, 
    icon: 'mdi-trophy' 
  }
])

// 模拟成绩趋势（实际项目中应该从API获取）
const scoreTrend = computed(() => {
  // 这里可以根据实际数据计算趋势
  return 5 // 示例：提升5%
})

// 过滤后的成绩
const filteredScores = computed(() => {
  let filtered = scores.value
  
  if (filterSemester.value) {
    filtered = filtered.filter(s => s.semester === filterSemester.value)
  }
  
  if (filterType.value) {
    filtered = filtered.filter(s => s.type === filterType.value)
  }
  
  return filtered
})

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

const getScoreComment = (score) => {
  if (score >= 90) return '优秀！继续保持'
  if (score >= 80) return '良好，还有提升空间'
  if (score >= 70) return '及格，需要加强学习'
  return '不及格，建议重新学习'
}

const getTrendColor = (trend) => {
  return trend > 0 ? 'success' : 'error'
}

const viewScore = (score) => {
  selectedScore.value = score
  scoreDialog.value = true
}

const applyFilters = () => {
  // 筛选逻辑已通过计算属性实现
}

const refreshScores = async () => {
  try {
    const { data } = await scoresApi.getScores()
    scores.value = data.scores || []
  } catch (error) {
    console.error('刷新成绩失败:', error)
  }
}

onMounted(async () => {
  try { 
    const { data } = await scoresApi.getScores()
    scores.value = data.scores || []
  } catch (error) {
    console.error('加载成绩失败:', error)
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

/* 霓虹灯效果 */
.neon-pink {
  color: #ff2442;
  text-shadow: 
    0 0 5px #ff2442,
    0 0 10px #ff2442,
    0 0 15px #ff2442,
    0 0 20px #ff2442;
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