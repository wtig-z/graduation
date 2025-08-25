<template>
  <v-container class="pa-4" fluid>
    <!-- 年轻化风格个人信息头部 -->
    <v-row class="mb-6">
      <v-col cols="12">
        <v-sheet rounded="xl" class="pa-6 modern-gradient shadow-strong">
          <div class="d-flex align-center">
            <v-avatar size="80" class="mr-4 glass-effect">
              <v-img :src="profile.avatar || 'https://via.placeholder.com/150'" alt="avatar" />
            </v-avatar>
            <div class="flex-grow-1">
              <div class="text-h5 font-weight-bold modern-text">个人资料</div>
              <div class="text-body-2 mt-1 modern-subtitle">完善你的学习画像，获得更精准的推荐</div>
            </div>
            <v-btn 
              icon 
              variant="text" 
              color="white" 
              class="glass-effect"
              @click="editAvatar"
            >
              <v-icon>mdi-camera</v-icon>
            </v-btn>
          </div>
        </v-sheet>
      </v-col>
    </v-row>

    <!-- 小红书风格表单卡片 -->
    <v-row justify="center">
      <v-col cols="12" md="8" lg="6">
        <v-card elevation="0" class="pa-6 rounded-xl shadow-medium glass-effect">
          <div class="text-h6 font-weight-bold text-gradient mb-6 d-flex align-center">
            <v-icon color="primary" class="mr-3">mdi-account-edit</v-icon>
            编辑资料
          </div>
          
          <v-form @submit.prevent="save" ref="form">
            <v-row>
              <!-- 专业选择 -->
              <v-col cols="12" md="6">
                <v-text-field 
                  v-model="profile.major" 
                  label="专业" 
                  variant="outlined" 
                  density="comfortable"
                  :rules="[v => !!v || '专业不能为空']"
                  required
                  prepend-inner-icon="mdi-school"
                  class="rounded-lg"
                />
              </v-col>
              
              <!-- 年级选择 -->
              <v-col cols="12" md="6">
                <v-text-field 
                  v-model="profile.grade" 
                  label="年级" 
                  variant="outlined" 
                  density="comfortable"
                  :rules="[v => !!v || '年级不能为空']"
                  required
                  prepend-inner-icon="mdi-calendar"
                  class="rounded-lg"
                />
              </v-col>
              
              <!-- 个性签名 -->
              <v-col cols="12">
                <v-textarea 
                  v-model="profile.signature" 
                  label="个性签名" 
                  variant="outlined" 
                  density="comfortable" 
                  rows="3"
                  :rules="[v => !v || v.length <= 100 || '签名不能超过100个字符']"
                  prepend-inner-icon="mdi-format-quote-close"
                  class="rounded-lg"
                  placeholder="写一句激励自己的话..."
                />
                <div class="text-caption text-medium-emphasis mt-1 text-right">
                  {{ profile.signature?.length || 0 }}/100
                </div>
              </v-col>
              
              <!-- 兴趣标签 -->
              <v-col cols="12">
                <div class="text-body-1 font-weight-medium mb-3 text-gradient">
                  <v-icon color="primary" class="mr-2">mdi-tag-multiple</v-icon>
                  兴趣标签
                </div>
                <v-combobox
                  v-model="profile.interests"
                  :items="availableInterests"
                  label="选择兴趣标签"
                  variant="outlined"
                  density="comfortable"
                  multiple
                  chips
                  closable-chips
                  clearable
                  :loading="loadingInterests"
                  class="rounded-lg"
                  placeholder="选择或输入你的兴趣..."
                />
                <div class="text-caption text-medium-emphasis mt-2">
                  选择3-5个标签，帮助我们更好地了解你的学习偏好
                </div>
              </v-col>
              
              <!-- 保存按钮 -->
              <v-col cols="12" class="text-center">
                <v-btn 
                  type="submit" 
                  color="primary" 
                  :loading="saving" 
                  class="rounded-pill btn-primary px-8"
                  size="large"
                >
                  <v-icon start>mdi-content-save</v-icon>
                  保存资料
                </v-btn>
              </v-col>
            </v-row>
          </v-form>
        </v-card>
      </v-col>
    </v-row>

    <!-- 小红书风格成功/失败消息提示 -->
    <v-snackbar
      v-model="snackbar.show"
      :color="snackbar.color"
      :timeout="3000"
      location="top"
      class="rounded-pill"
    >
      <div class="d-flex align-center">
        <v-icon class="mr-2">{{ snackbar.icon }}</v-icon>
        {{ snackbar.message }}
      </div>
      
      <template v-slot:actions>
        <v-btn
          color="white"
          variant="text"
          @click="snackbar.show = false"
          class="rounded-pill"
        >
          关闭
        </v-btn>
      </template>
    </v-snackbar>
  </v-container>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { profileApi } from '@/api/profile'

const authStore = useAuthStore()
const form = ref(null)
const profile = ref({ 
  major: '', 
  grade: '', 
  signature: '', 
  interests: [], 
  avatar: '' 
})
const saving = ref(false)
const snackbar = ref({
  show: false,
  message: '',
  color: 'success',
  icon: 'mdi-check-circle'
})
const availableInterests = ref([])
const loadingInterests = ref(false)

// 获取兴趣标签列表
const fetchInterests = async () => {
  loadingInterests.value = true
  try {
    const { data } = await profileApi.getInterests()
    availableInterests.value = data.interests || []
  } catch (error) {
    console.error('获取兴趣标签失败:', error)
    showMessage('获取兴趣标签失败', 'error')
  } finally {
    loadingInterests.value = false
  }
}

// 从 store 获取用户信息
onMounted(async () => {
  try {
    // 并行获取用户信息和兴趣标签
    await Promise.all([
      fetchInterests(),
      (async () => {
        const userProfile = authStore.userProfile
        if (userProfile) {
          profile.value = {
            major: userProfile.major || '',
            grade: userProfile.grade || '',
            signature: userProfile.signature || '',
            interests: userProfile.interests || [],
            avatar: userProfile.avatar || ''
          }
        }
      })()
    ])
  } catch (error) {
    console.error('获取用户信息失败:', error)
  }
})

const save = async () => {
  // 表单验证
  const { valid } = await form.value.validate()
  if (!valid) {
    showMessage('请填写必填项', 'warning')
    return
  }

  saving.value = true
  try {
    // 调用 API 保存个人信息
    await profileApi.updateProfile(profile.value)
    
    // 更新 store 中的用户信息
    authStore.updateProfile(profile.value)
    
    // 显示成功提示
    showMessage('个人信息保存成功！', 'success')
  } catch (error) {
    console.error('保存失败:', error)
    showMessage('保存失败，请重试', 'error')
  } finally {
    saving.value = false
  }
}

// 编辑头像
const editAvatar = () => {
  // 这里可以添加头像编辑逻辑
  showMessage('头像编辑功能开发中...', 'info')
}

// 显示消息
const showMessage = (message, type = 'success') => {
  const icons = {
    success: 'mdi-check-circle',
    error: 'mdi-alert-circle',
    warning: 'mdi-alert',
    info: 'mdi-information'
  }
  
  snackbar.value = {
    show: true,
    message,
    color: type,
    icon: icons[type]
  }
}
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
.v-text-field:deep(.v-field--focused) {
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
</style> 