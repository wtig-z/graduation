<template>
  <v-container fluid class="pa-4">
    <!-- 年轻化风格欢迎区域 -->
    <v-row>
      <v-col cols="12">
        <v-sheet rounded="xl" class="pa-6 modern-gradient shadow-strong glass-effect-enhanced">
          <div class="d-flex align-center">
            <v-avatar size="80" class="mr-4 glass-effect pulse">
              <v-icon size="40" color="white">mdi-account-circle</v-icon>
            </v-avatar>
            <div class="flex-grow-1">
              <div class="text-h4 font-weight-bold modern-text mb-2">欢迎回来！</div>
              <div class="text-body-1 mt-1 modern-subtitle">{{ userProfile.signature || '开始你的个性化学习之旅吧！✨' }}</div>
            </div>
            <v-btn 
              icon 
              variant="text" 
              color="white" 
              class="glass-effect rounded-circle"
              @click="refreshData"
            >
              <v-icon>mdi-refresh</v-icon>
            </v-btn>
          </div>
        </v-sheet>
      </v-col>
    </v-row>

    <!-- 小红书风格统计卡片区域 -->
    <v-row class="mt-6">
      <v-col cols="12" md="3" v-for="(s, index) in statCards" :key="s.label">
        <v-card 
          elevation="0" 
          class="pa-5 rounded-xl shadow-soft border-gradient hover-lift card-stack" 
          :style="{ animationDelay: `${index * 0.1}s` }"
        >
          <div v-if="loading" class="d-flex align-center">
            <v-skeleton-loader type="avatar" class="mr-3" />
            <div class="flex-grow-1">
              <v-skeleton-loader type="text" class="mb-1" />
              <v-skeleton-loader type="text" width="60%" />
            </div>
          </div>
          <div v-else class="d-flex align-center">
            <v-avatar size="56" class="mr-4 gradient-bg glow">
              <v-icon size="28" color="white">{{ s.icon }}</v-icon>
            </v-avatar>
            <div>
              <div class="text-h5 font-weight-bold text-gradient-animated mb-1">{{ s.value }}</div>
              <div class="text-body-2 text-medium-emphasis">{{ s.label }}</div>
            </div>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- 小红书风格推荐区域 -->
    <v-row class="mt-8">
      <v-col cols="12">
        <div class="text-h5 font-weight-bold mb-6 text-gradient-animated d-flex align-center">
          <v-icon color="primary" class="mr-3">mdi-star</v-icon>
          个性化推荐
        </div>
        <v-row>
          <v-col cols="12" md="3" v-for="(c, index) in recCards" :key="c.title">
            <v-card 
              class="pa-6 rounded-xl shadow-medium hover-card glow" 
              elevation="0" 
              @click="goToRecommendations(c.type)"
              :style="{ animationDelay: `${index * 0.15}s` }"
            >
              <v-avatar size="72" class="mb-4 gradient-bg pulse">
                <v-icon size="36" color="white">{{ c.icon }}</v-icon>
              </v-avatar>
              <div class="text-h6 font-weight-bold mb-2">{{ c.title }}</div>
              <div class="text-body-2 text-medium-emphasis mb-3">{{ c.desc }}</div>
              <v-chip 
                :color="getTypeColor(c.type)" 
                size="small" 
                variant="flat" 
                class="rounded-pill"
              >
                {{ getTypeText(c.type) }}
              </v-chip>
            </v-card>
          </v-col>
        </v-row>
      </v-col>
    </v-row>

    <!-- 最近课程和学习计划区域 -->
    <v-row class="mt-8">
      <!-- 最近课程区域 -->
      <v-col cols="12" md="7">
        <v-card elevation="0" class="rounded-xl shadow-medium glass-effect-enhanced">
          <v-card-title class="text-subtitle-1 font-weight-bold text-gradient-animated pa-6">
            <v-icon color="primary" class="mr-2">mdi-book-open-variant</v-icon>
            最近课程
          </v-card-title>
          <v-divider />
          <div v-if="loading">
            <v-skeleton-loader type="table-row" class="mx-4 my-2" v-for="i in 3" :key="i" />
          </div>
          <v-data-table 
            v-else 
            :items="recentCourses" 
            :headers="courseHeaders" 
            density="comfortable" 
            class="elevation-0 rounded-xl" 
            hide-default-footer 
          />
        </v-card>
      </v-col>

      <!-- 学习计划区域 -->
      <v-col cols="12" md="5">
        <v-card elevation="0" class="pa-5 rounded-xl shadow-medium glass-effect-enhanced">
          <div class="text-subtitle-1 font-weight-bold mb-5 text-gradient-animated d-flex align-center">
            <v-icon color="primary" class="mr-2">mdi-calendar-check</v-icon>
            学习计划
          </div>
          <div v-if="loading">
            <v-skeleton-loader type="list-item-three-line" class="mb-3" v-for="i in 3" :key="i" />
          </div>
          <v-row dense v-else>
            <v-col cols="12" v-for="(plan, index) in recentPlans" :key="plan.id">
              <v-sheet 
                class="pa-4 rounded-lg shadow-soft hover-lift" 
                elevation="0"
                :style="{ animationDelay: `${index * 0.1}s` }"
              >
                <div class="d-flex align-center justify-space-between mb-3">
                  <div class="text-body-1 font-weight-medium">{{ plan.title }}</div>
                  <v-chip 
                    :color="planChipColor(plan.status)" 
                    size="small" 
                    variant="flat" 
                    class="rounded-pill"
                  >
                    {{ planStatusText(plan.status) }}
                  </v-chip>
                </div>
                <v-progress-linear 
                  :model-value="plan.progress" 
                  height="10" 
                  rounded 
                  color="primary" 
                  class="rounded-pill"
                />
                <div class="text-caption text-medium-emphasis mt-2 text-right">
                  {{ plan.progress }}% 完成
                </div>
              </v-sheet>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>

    <!-- 小红书风格快速操作区域 -->
    <v-row class="mt-8">
      <v-col cols="12">
        <v-card elevation="0" class="pa-6 rounded-xl shadow-medium glass-effect-enhanced">
          <div class="text-h6 font-weight-bold text-gradient-animated mb-5 text-center">
            <v-icon color="primary" class="mr-2">mdi-lightning-bolt</v-icon>
            快速操作
          </div>
          <v-row class="text-center">
            <v-col cols="6" md="3" v-for="action in quickActions" :key="action.title">
              <v-btn 
                variant="text" 
                class="pa-4 rounded-xl d-flex flex-column align-center"
                @click="action.handler"
                height="auto"
              >
                <v-avatar size="48" class="mb-3 gradient-bg">
                  <v-icon size="24" color="white">{{ action.icon }}</v-icon>
                </v-avatar>
                <div class="text-body-2 font-weight-medium">{{ action.title }}</div>
              </v-btn>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { coursesApi } from '@/api/courses'
import { scoresApi } from '@/api/scores'
import { planApi } from '@/api/plan'

const router = useRouter()
const authStore = useAuthStore()

const userProfile = computed(() => authStore.userProfile)

const loading = ref(true)
const courseStats = ref({ totalCourses: 0, completedCourses: 0, averageScore: 0 })
const recentCourses = ref([])
const recentPlans = ref([])

const courseHeaders = [
  { title: '课程名称', key: 'name' },
  { title: '类型', key: 'type' },
  { title: '学分', key: 'credits' },
  { title: '状态', key: 'status' },
  { title: '成绩', key: 'score' }
]

const statCards = computed(() => [
  { label: '总课程数', value: courseStats.value.totalCourses, icon: 'mdi-text-box-outline' },
  { label: '已完成', value: courseStats.value.completedCourses, icon: 'mdi-check-decagram-outline' },
  { label: '平均分', value: courseStats.value.averageScore, icon: 'mdi-star-outline' },
  { label: '学习计划', value: recentPlans.value.length, icon: 'mdi-trophy-outline' }
])

const recCards = [
  { title: '必修入门', desc: '专业核心课程推荐', icon: 'mdi-book-outline', type: 'required' },
  { title: '弱科补弱', desc: '针对性强化辅导', icon: 'mdi-tools', type: 'weak' },
  { title: '优科进阶', desc: '深度学习与拓展', icon: 'mdi-trending-up', type: 'advanced' },
  { title: '兴趣拓展', desc: '多元化学习资源', icon: 'mdi-compass-outline', type: 'interest' }
]

const quickActions = [
  { title: '添加课程', icon: 'mdi-plus-circle', handler: () => router.push('/courses') },
  { title: '查看成绩', icon: 'mdi-chart-line', handler: () => router.push('/scores') },
  { title: '制定计划', icon: 'mdi-calendar-plus', handler: () => router.push('/plan') },
  { title: '个人设置', icon: 'mdi-cog', handler: () => router.push('/profile') }
]

const planChipColor = status => ({ completed: 'success', in_progress: 'warning', not_started: 'grey', paused: 'error' }[status] || 'grey')
const planStatusText = status => ({ completed: '已完成', in_progress: '进行中', not_started: '未开始', paused: '已暂停' }[status] || '-')

const getTypeColor = (type) => {
  const colors = {
    required: 'error',
    weak: 'warning',
    advanced: 'success',
    interest: 'info'
  }
  return colors[type] || 'grey'
}

const getTypeText = (type) => {
  const texts = {
    required: '必修',
    weak: '补弱',
    advanced: '进阶',
    interest: '兴趣'
  }
  return texts[type] || type
}

const goToRecommendations = type => router.push(`/recommendations?type=${type}`)

const refreshData = async () => {
  loading.value = true
  try {
    await Promise.all([
      fetchCourseStats(),
      fetchScoreStats(),
      fetchPlanStats()
    ])
  } finally {
    loading.value = false
  }
}

const fetchCourseStats = async () => {
  try {
    const { data } = await coursesApi.getCourses()
    const { summary } = data
    courseStats.value = {
      totalCourses: data.courses?.length || 0,
      completedCourses: data.courses?.filter(c => c.status === 'completed').length || 0,
      averageScore: 0
    }
    recentCourses.value = data.courses.slice(0, 5)
  } catch {}
}

const fetchScoreStats = async () => {
  try {
    const { data } = await scoresApi.getScores()
    courseStats.value.averageScore = data.summary?.averageScore || 0
  } catch {}
}

const fetchPlanStats = async () => {
  try {
    const { data } = await planApi.getPlans()
    recentPlans.value = data.plans.slice(0, 4)
  } catch {}
}

onMounted(async () => {
  loading.value = true
  try {
    await Promise.all([
      fetchCourseStats(),
      fetchScoreStats(),
      fetchPlanStats()
    ])
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.hover-card {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
}

.hover-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 16px 48px rgba(255, 36, 66, 0.2) !important;
}

.fade-in-up {
  animation: fadeInUp 0.6s ease-out forwards;
  opacity: 0;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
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
</style> 