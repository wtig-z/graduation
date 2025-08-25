<template>
  <v-container class="pa-4" fluid>
    <!-- 年轻化风格欢迎头部 -->
    <v-row class="mb-6">
      <v-col cols="12">
        <v-sheet rounded="xl" class="pa-6 modern-gradient shadow-strong">
          <div class="text-center">
            <v-avatar size="100" class="mb-4 glass-effect">
              <v-icon size="50" color="white">mdi-account-plus</v-icon>
            </v-avatar>
            <div class="text-h4 font-weight-bold modern-text mb-2">完善你的学习画像</div>
            <div class="text-body-1 modern-subtitle">让我们更好地了解你，为你推荐最适合的学习内容</div>
          </div>
        </v-sheet>
      </v-col>
    </v-row>

    <!-- 小红书风格表单卡片 -->
    <v-row justify="center">
      <v-col cols="12" md="8" lg="6">
        <v-card elevation="0" class="pa-6 rounded-xl shadow-medium glass-effect">
          <div class="text-h6 font-weight-bold text-gradient mb-6 d-flex align-center justify-center">
            <v-icon color="primary" class="mr-3">mdi-clipboard-edit</v-icon>
            填写基本信息
          </div>
          
          <v-form ref="formRef" @submit.prevent="submit">
            <v-row>
              <!-- 专业选择 -->
              <v-col cols="12" md="6">
                <v-select 
                  v-model="form.major" 
                  :items="majors" 
                  label="专业" 
                  density="comfortable" 
                  variant="outlined" 
                  :rules="[v=>!!v||'请选择专业']" 
                  required
                  prepend-inner-icon="mdi-school"
                  class="rounded-lg"
                />
              </v-col>
              
              <!-- 年级选择 -->
              <v-col cols="12" md="6">
                <v-select 
                  v-model="form.grade" 
                  :items="grades" 
                  label="年级" 
                  density="comfortable" 
                  variant="outlined" 
                  :rules="[v=>!!v||'请选择年级']" 
                  required
                  prepend-inner-icon="mdi-calendar"
                  class="rounded-lg"
                />
              </v-col>
              
              <!-- 个性签名 -->
              <v-col cols="12">
                <v-textarea 
                  v-model="form.signature" 
                  label="个性签名" 
                  auto-grow 
                  rows="3" 
                  density="comfortable" 
                  variant="outlined"
                  prepend-inner-icon="mdi-format-quote-close"
                  placeholder="写一句激励自己的话..."
                  class="rounded-lg"
                />
                <div class="text-caption text-medium-emphasis mt-1 text-right">
                  {{ form.signature?.length || 0 }}/100
                </div>
              </v-col>
              
              <!-- 兴趣标签 -->
              <v-col cols="12">
                <div class="text-body-1 font-weight-medium mb-3 text-gradient">
                  <v-icon color="primary" class="mr-2">mdi-tag-multiple</v-icon>
                  兴趣标签
                </div>
                <v-combobox 
                  v-model="form.interests" 
                  :items="interestPool" 
                  label="选择兴趣标签" 
                  multiple 
                  chips 
                  closable-chips 
                  density="comfortable" 
                  variant="outlined"
                  class="rounded-lg"
                  placeholder="选择3-5个你感兴趣的方向..."
                />
                <div class="text-caption text-medium-emphasis mt-2">
                  选择你感兴趣的学习方向，帮助我们为你推荐相关内容
                </div>
              </v-col>
              
              <!-- 按钮组 -->
              <v-col cols="12" class="d-flex justify-center ga-4 mt-6">
                <v-btn 
                  type="submit" 
                  color="primary" 
                  :loading="saving" 
                  class="rounded-pill btn-primary px-8"
                  size="large"
                >
                  <v-icon start>mdi-check</v-icon>
                  保存并进入首页
                </v-btn>
                <v-btn 
                  variant="outlined" 
                  @click="skip" 
                  class="rounded-pill px-8"
                  size="large"
                >
                  <v-icon start>mdi-skip-next</v-icon>
                  跳过
                </v-btn>
              </v-col>
            </v-row>
          </v-form>
        </v-card>
      </v-col>
    </v-row>

    <!-- 小红书风格进度指示器 -->
    <v-row class="mt-8">
      <v-col cols="12" class="text-center">
        <div class="text-body-2 text-medium-emphasis mb-2">完成进度</div>
        <v-progress-linear 
          :model-value="completionProgress" 
          height="8" 
          rounded 
          color="primary" 
          class="rounded-pill mx-auto"
          style="max-width: 300px;"
        />
        <div class="text-caption text-medium-emphasis mt-2">
          {{ Math.round(completionProgress) }}% 完成
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const formRef = ref()
const saving = ref(false)

const form = reactive({ 
  major: '', 
  grade: '', 
  signature: '', 
  interests: [] 
})

const majors = [
  '计算机科学与技术',
  '软件工程',
  '人工智能',
  '数据科学与大数据技术',
  '网络工程',
  '信息安全'
]

const grades = ['2020', '2021', '2022', '2023', '2024']

const interestPool = [
  '人工智能', '大数据', '机器学习', '深度学习',
  '创业', '竞赛', '实习', '科研',
  '前端开发', '后端开发', '移动开发', '游戏开发',
  '云计算', '区块链', '物联网', '网络安全'
]

// 计算完成进度
const completionProgress = computed(() => {
  let progress = 0
  if (form.major) progress += 25
  if (form.grade) progress += 25
  if (form.signature) progress += 25
  if (form.interests.length > 0) progress += 25
  return progress
})

const submit = async () => {
  // 表单验证
  const { valid } = await formRef.value.validate()
  if (!valid) return
  
  saving.value = true
  try {
    // 模拟保存过程
    await new Promise(resolve => setTimeout(resolve, 1000))
    router.push('/dashboard')
  } catch (error) {
    console.error('保存失败:', error)
  } finally {
    saving.value = false
  }
}

const skip = () => router.push('/dashboard')
</script>

<style scoped>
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

.glass-effect {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.text-gradient {
  background: linear-gradient(45deg, #ff2442, #ff6b9d);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.btn-primary {
  background: linear-gradient(45deg, #ff2442, #ff6b9d) !important;
  border: none !important;
  box-shadow: 0 8px 24px rgba(255, 36, 66, 0.3) !important;
  transition: all 0.3s ease !important;
  height: 48px !important;
}

.btn-primary:hover {
  transform: translateY(-2px) !important;
  box-shadow: 0 12px 32px rgba(255, 36, 66, 0.4) !important;
}

/* 输入框聚焦效果 */
.v-select:deep(.v-field--focused) {
  border-color: #ff2442 !important;
}

.v-textarea:deep(.v-field--focused) {
  border-color: #ff2442 !important;
}

/* 标签样式 */
.v-chip {
  transition: all 0.3s ease;
}

.v-chip:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(255, 36, 66, 0.2);
}

/* 进度条样式 */
.v-progress-linear {
  transition: all 0.3s ease;
}

.v-progress-linear:hover {
  transform: scaleY(1.2);
}
</style> 