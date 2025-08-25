<template>
  <v-container fluid class="pa-4">
    <!-- 传统网页风格页面头部 -->
    <v-row class="mb-6">
      <v-col cols="12">
        <v-sheet class="pa-6 header-section">
          <div class="d-flex align-center justify-space-between">
            <div class="d-flex align-center">
              <v-avatar size="48" class="mr-4 header-avatar">
                <v-icon size="24" color="white">mdi-star</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold header-title mb-2">个性化学习推荐</div>
                <div class="text-body-1 header-subtitle">基于你的学习情况，为你推荐最适合的学习资源</div>
              </div>
            </div>
            <div class="d-flex align-center">
              <v-chip color="white" variant="outlined" class="mr-3">
                <v-icon start size="small">mdi-lightbulb</v-icon>
                推荐：{{ totalRecommendations }}
              </v-chip>
              <v-btn 
                icon 
                variant="text" 
                color="white" 
                class="refresh-btn"
                @click="refreshRecommendations"
              >
                <v-icon>mdi-refresh</v-icon>
              </v-btn>
            </div>
          </div>
        </v-sheet>
      </v-col>
    </v-row>

    <!-- 传统网页风格统计卡片 -->
    <v-row class="mb-6">
      <v-col cols="12" md="3" v-for="(stat, index) in recommendationStats" :key="stat.label">
        <v-card 
          elevation="1" 
          class="pa-4 stat-card" 
        >
          <div class="d-flex align-center">
            <v-avatar size="40" class="mr-3 stat-avatar">
              <v-icon color="white" size="20">{{ stat.icon }}</v-icon>
            </v-avatar>
            <div>
              <div class="text-h5 font-weight-bold stat-value">{{ stat.value }}</div>
              <div class="text-caption text-medium-emphasis">{{ stat.label }}</div>
            </div>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- 传统网页风格推荐类型标签页 -->
    <v-card elevation="1" class="pa-6">
      <div class="text-h6 font-weight-bold mb-6 d-flex align-center justify-center">
        <v-icon color="primary" class="mr-2">mdi-compass</v-icon>
        选择推荐类型
      </div>
      
      <v-tabs v-model="active" align-tabs="center" color="primary">
        <v-tab value="required">
          <v-icon start>mdi-book-outline</v-icon>
          必修入门
        </v-tab>
        <v-tab value="weak">
          <v-icon start>mdi-tools</v-icon>
          弱科补弱
        </v-tab>
        <v-tab value="advanced">
          <v-icon start>mdi-trending-up</v-icon>
          优科进阶
        </v-tab>
        <v-tab value="interest">
          <v-icon start>mdi-compass-outline</v-icon>
          兴趣拓展
        </v-tab>
      </v-tabs>

      <!-- 搜索栏 -->
      <div class="mt-6">
        <v-text-field
          v-model="searchQuery"
          prepend-inner-icon="mdi-magnify"
          label="搜索推荐内容..."
          variant="outlined"
          density="comfortable"
          clearable
          @input="handleSearch"
          @click:clear="clearSearch"
        />
      </div>

      <!-- 推荐内容展示 -->
      <v-window v-model="active" class="mt-6">
        <v-window-item v-for="t in types" :key="t" :value="t">
          <!-- 搜索结果或分类内容 -->
          <div v-if="searchQuery && searchResults.length > 0">
            <div class="text-subtitle-1 font-weight-bold mb-4 d-flex align-center">
              <v-icon color="primary" class="mr-2">mdi-magnify</v-icon>
              搜索结果 ({{ searchResults.length }})
            </div>
            <v-row>
              <v-col cols="12" md="4" lg="3" v-for="(r, index) in searchResults" :key="r.id">
                <recommendation-card 
                  :resource="r" 
                  @view-detail="viewDetail"
                  @add-to-plan="addToPlan"
                />
              </v-col>
            </v-row>
          </div>
          
          <!-- 分类推荐内容 -->
          <div v-else>
            <v-row>
              <v-col cols="12" md="4" lg="3" v-for="(r, index) in filteredResources" :key="r.id">
                <recommendation-card 
                  :resource="r" 
                  @view-detail="viewDetail"
                  @add-to-plan="addToPlan"
                />
              </v-col>
            </v-row>
            
            <!-- 空状态 -->
            <div v-if="filteredResources.length === 0" class="text-center py-12">
              <v-avatar size="80" class="mb-4 empty-avatar">
                <v-icon size="40" color="grey">mdi-magnify-close</v-icon>
              </v-avatar>
              <div class="text-h6 text-grey mb-2">暂无推荐内容</div>
              <div class="text-body-2 text-grey-lighten-1">试试其他分类或搜索关键词</div>
            </div>
          </div>
        </v-window-item>
      </v-window>
    </v-card>

    <!-- 传统网页风格推荐详情对话框 -->
    <v-dialog v-model="detailDialog" max-width="800" persistent>
      <v-card>
        <v-card-title class="d-flex align-center justify-space-between pa-6">
          <span class="text-h6 font-weight-bold">{{ selectedResource?.title }}</span>
          <v-btn icon @click="detailDialog = false" variant="text">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-card-title>
        
        <v-card-text v-if="selectedResource" class="pa-6">
          <v-row>
            <v-col cols="12" md="6">
              <v-img :src="selectedResource.image" height="200" cover class="mb-4" />
            </v-col>
            <v-col cols="12" md="6">
              <div class="text-subtitle-1 font-weight-bold mb-3">推荐理由</div>
              <div class="text-body-2 text-medium-emphasis mb-4">{{ selectedResource.reason }}</div>
              
              <div class="text-subtitle-1 font-weight-bold mb-3">学习目标</div>
              <div class="text-body-2 text-medium-emphasis mb-4">{{ selectedResource.objectives }}</div>
              
              <div class="text-subtitle-1 font-weight-bold mb-3">预计时长</div>
              <div class="text-body-2 text-medium-emphasis mb-4">{{ selectedResource.duration }}</div>
              
              <div class="text-subtitle-1 font-weight-bold mb-3">难度等级</div>
              <v-chip :color="getDifficultyColor(selectedResource.difficulty)" variant="flat">
                {{ selectedResource.difficulty }}
              </v-chip>
            </v-col>
          </v-row>
          
          <v-divider class="my-6" />
          
          <div class="text-subtitle-1 font-weight-bold mb-3">详细描述</div>
          <div class="text-body-2">{{ selectedResource.description }}</div>
        </v-card-text>
        
        <v-card-actions class="pa-6">
          <v-spacer />
          <v-btn @click="detailDialog = false" variant="outlined">关闭</v-btn>
          <v-btn 
            color="primary" 
            @click="addToPlan(selectedResource)"
            :loading="addingToPlan"
          >
            <v-icon start>mdi-plus</v-icon>
            添加到学习计划
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- 传统网页风格添加到计划对话框 -->
    <v-dialog v-model="planDialog" max-width="600" persistent>
      <v-card>
        <v-card-title class="text-h6 font-weight-bold pa-6">添加到学习计划</v-card-title>
        <v-card-text class="pa-6">
          <v-form ref="planFormRef">
            <v-text-field
              v-model="planForm.title"
              label="计划标题"
              variant="outlined"
              density="comfortable"
              :rules="[v => !!v || '标题不能为空']"
              required
            />
            <v-textarea
              v-model="planForm.description"
              label="计划描述"
              variant="outlined"
              density="comfortable"
              rows="3"
            />
            <v-row>
              <v-col cols="6">
                <v-select
                  v-model="planForm.priority"
                  label="优先级"
                  variant="outlined"
                  density="comfortable"
                  :items="priorityOptions"
                  item-title="text"
                  item-value="value"
                />
              </v-col>
              <v-col cols="6">
                <v-text-field
                  v-model="planForm.deadline"
                  label="截止日期"
                  variant="outlined"
                  density="comfortable"
                  type="date"
                />
              </v-col>
            </v-row>
          </v-form>
        </v-card-text>
        <v-card-actions class="pa-6">
          <v-spacer />
          <v-btn @click="planDialog = false" variant="outlined">取消</v-btn>
          <v-btn 
            color="primary" 
            @click="confirmAddToPlan"
            :loading="addingToPlan"
          >
            确认添加
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- 成功提示 -->
    <v-snackbar
      v-model="snackbar.show"
      :color="snackbar.color"
      :timeout="3000"
      location="top"
    >
      {{ snackbar.message }}
      <template v-slot:actions>
        <v-btn color="white" variant="text" @click="snackbar.show = false">
          关闭
        </v-btn>
      </template>
    </v-snackbar>
  </v-container>
</template>

<script setup>
import { ref, watch, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { recommendationsApi } from '@/api/recommendations'
import { planApi } from '@/api/plan'
import RecommendationCard from '@/components/RecommendationCard.vue'

const route = useRoute()
const types = ['required', 'weak', 'advanced', 'interest']
const active = ref(route.query.type || 'required')
const resources = ref([])
const searchQuery = ref('')
const searchResults = ref([])
const detailDialog = ref(false)
const planDialog = ref(false)
const selectedResource = ref(null)
const addingToPlan = ref(false)
const planFormRef = ref(null)

// 表单数据
const planForm = ref({
  title: '',
  description: '',
  priority: 'medium',
  deadline: ''
})

// 优先级选项
const priorityOptions = [
  { text: '高', value: 'high' },
  { text: '中', value: 'medium' },
  { text: '低', value: 'low' }
]

// 成功提示
const snackbar = ref({
  show: false,
  message: '',
  color: 'success'
})

// 计算推荐统计
const totalRecommendations = computed(() => resources.value.length)

const recommendationStats = computed(() => [
  { 
    label: '总推荐数', 
    value: resources.value.length, 
    icon: 'mdi-star' 
  },
  { 
    label: '必修推荐', 
    value: resources.value.filter(r => r.type === 'required').length, 
    icon: 'mdi-book-check' 
  },
  { 
    label: '补弱推荐', 
    value: resources.value.filter(r => r.type === 'weak').length, 
    icon: 'mdi-tools' 
  },
  { 
    label: '进阶推荐', 
    value: resources.value.filter(r => r.type === 'advanced').length, 
    icon: 'mdi-trending-up' 
  }
])

// 过滤后的资源（排除已搜索状态）
const filteredResources = computed(() => {
  if (searchQuery.value) return []
  return resources.value.filter(r => r.type === active.value)
})

// 加载推荐内容
const load = async () => {
  try {
    const { data } = await recommendationsApi.getByType(active.value)
    resources.value = data.resources || []
  } catch (error) {
    console.error('加载推荐内容失败:', error)
    showMessage('加载推荐内容失败，请刷新页面重试', 'error')
    resources.value = [] // 确保在错误时设置为空数组
  }
}

// 搜索处理
const handleSearch = async () => {
  if (!searchQuery.value.trim()) {
    searchResults.value = []
    return
  }
  
  try {
    const { data } = await recommendationsApi.search({ q: searchQuery.value })
    searchResults.value = data.resources || []
  } catch (error) {
    console.error('搜索失败:', error)
    showMessage('搜索失败，请重试', 'error')
  }
}

// 清除搜索
const clearSearch = () => {
  searchQuery.value = ''
  searchResults.value = []
}

// 查看详情
const viewDetail = (resource) => {
  selectedResource.value = resource
  detailDialog.value = true
}

// 添加到计划
const addToPlan = (resource) => {
  selectedResource.value = resource
  planForm.value = {
    title: resource.title,
    description: resource.description,
    priority: 'medium',
    deadline: ''
  }
  planDialog.value = true
}

// 确认添加到计划
const confirmAddToPlan = async () => {
  if (!selectedResource.value) return
  
  // 表单验证
  if (planFormRef.value) {
    const { valid } = await planFormRef.value.validate()
    if (!valid) {
      showMessage('请填写必填项', 'warning')
      return
    }
  }
  
  addingToPlan.value = true
  try {
    const planData = {
      title: planForm.value.title,
      description: planForm.value.description,
      type: selectedResource.value.type,
      resourceId: selectedResource.value.id,
      resourceTitle: selectedResource.value.title,
      startDate: new Date().toISOString().split('T')[0],
      endDate: planForm.value.deadline || null
    }
    
    await planApi.createPlan(planData)
    
    showMessage('已成功添加到学习计划！', 'success')
    planDialog.value = false
    detailDialog.value = false
    
    // 重置表单
    planForm.value = {
      title: '',
      description: '',
      priority: 'medium',
      deadline: ''
    }
    selectedResource.value = null
  } catch (error) {
    console.error('添加到计划失败:', error)
    showMessage('添加到计划失败，请重试', 'error')
  } finally {
    addingToPlan.value = false
  }
}

// 显示消息
const showMessage = (message, type = 'success') => {
  snackbar.value = {
    show: true,
    message,
    color: type
  }
}

// 获取难度颜色
const getDifficultyColor = (difficulty) => {
  const colors = {
    '初级': 'success',
    '中级': 'warning',
    '高级': 'error'
  }
  return colors[difficulty] || 'grey'
}

// 刷新推荐
const refreshRecommendations = async () => {
  await load()
}

// 应用筛选
const applyFilters = () => {
  // 筛选逻辑已通过计算属性实现
  // 这里可以添加额外的筛选逻辑
}

// 监听路由参数变化
watch(active, load)

// 监听搜索查询变化
watch(searchQuery, (newVal) => {
  if (!newVal) {
    searchResults.value = []
  }
})

onMounted(load)
</script>

<style scoped>
/* 传统网页风格样式 */

/* 页面头部样式 */
.header-section {
  background: linear-gradient(135deg, #1976d2 0%, #42a5f5 100%);
  color: white;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.header-avatar {
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.header-title {
  color: white;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.header-subtitle {
  color: rgba(255, 255, 255, 0.9);
}

.refresh-btn {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
  transition: background-color 0.2s ease;
}

.refresh-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

/* 统计卡片样式 */
.stat-card {
  border: 1px solid #e0e0e0;
  transition: all 0.2s ease;
  border-radius: 4px;
  background: #ffffff;
}

.stat-card:hover {
  border-color: #1976d2;
  box-shadow: 0 2px 8px rgba(25, 118, 210, 0.15);
}

.stat-avatar {
  background: #1976d2;
}

.stat-value {
  color: #1976d2;
  font-size: 1.5rem;
}

/* 空状态样式 */
.empty-avatar {
  background: #f5f5f5;
  border: 1px solid #e0e0e0;
}

/* 基础样式 */
.text-gradient {
  color: #1976d2;
}

/* 标签页样式 */
.v-tabs {
  border-bottom: 1px solid #e0e0e0;
}

.v-tab {
  text-transform: none;
  font-weight: 500;
  min-height: 48px;
}

.v-tab--selected {
  color: #1976d2;
  border-bottom: 2px solid #1976d2;
}

/* 对话框样式 */
.v-dialog .v-card {
  border-radius: 4px;
}

.v-card-title {
  border-bottom: 1px solid #e0e0e0;
  background: #fafafa;
}

/* 表单控件样式 */
.v-text-field,
.v-textarea,
.v-select {
  margin-bottom: 16px;
}

.v-text-field .v-field__outline {
  border-color: #e0e0e0;
}

.v-text-field:focus-within .v-field__outline {
  border-color: #1976d2;
}

/* 搜索框样式 */
.v-text-field {
  max-width: 400px;
}

/* 按钮样式 */
.v-btn {
  text-transform: none;
  font-weight: 500;
  border-radius: 4px;
}

.v-btn--variant-outlined {
  border-width: 1px;
}

.v-btn--variant-outlined:hover {
  background: rgba(25, 118, 210, 0.04);
}

/* 卡片样式 */
.v-card {
  border-radius: 4px;
  border: 1px solid #e0e0e0;
}

.v-card:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

/* 分割线样式 */
.v-divider {
  border-color: #e0e0e0;
}

/* 提示框样式 */
.v-snackbar {
  border-radius: 4px;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .header-title {
    font-size: 1.5rem !important;
  }
  
  .stat-card {
    margin-bottom: 16px;
  }
  
  .v-tabs {
    flex-wrap: wrap;
  }
  
  .v-tab {
    min-width: auto;
    padding: 0 16px;
  }
}

@media (max-width: 600px) {
  .header-section {
    padding: 16px !important;
  }
  
  .header-title {
    font-size: 1.25rem !important;
  }
  
  .header-subtitle {
    font-size: 0.875rem !important;
  }
  
  .stat-value {
    font-size: 1.25rem !important;
  }
}

/* 移除所有动画和特效 */
* {
  animation: none !important;
  transition: none !important;
}

/* 恢复必要的过渡效果 */
.v-btn,
.v-card,
.stat-card {
  transition: all 0.2s ease !important;
}

/* 传统网页的间距和布局 */
.v-container {
  max-width: 1200px;
  margin: 0 auto;
}

.v-row {
  margin: 0 -8px;
}

.v-col {
  padding: 8px;
}

/* 传统网页的阴影 */
.v-card {
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24);
}

.v-card:hover {
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.16), 0 3px 6px rgba(0, 0, 0, 0.23);
}

/* 传统网页的颜色方案 */
:root {
  --primary-color: #1976d2;
  --secondary-color: #42a5f5;
  --text-primary: #212121;
  --text-secondary: #757575;
  --border-color: #e0e0e0;
  --background-color: #fafafa;
  --card-background: #ffffff;
}

/* 应用颜色变量 */
.header-section {
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
}

.stat-value {
  color: var(--primary-color);
}

.stat-avatar {
  background: var(--primary-color);
}

.v-tab--selected {
  color: var(--primary-color);
  border-bottom-color: var(--primary-color);
}

.text-gradient {
  color: var(--primary-color);
}
</style> 