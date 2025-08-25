<template>
  <v-container class="fill-height" fluid>
    <div class="gradient-bg absolute-fill"></div>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="5" lg="4">
        <v-card elevation="0" class="pa-6 rounded-xl shadow-strong glass-effect">
          <div class="text-center mb-6">
            <v-avatar size="80" class="mb-4 gradient-bg">
              <v-icon size="40" color="white">mdi-heart</v-icon>
            </v-avatar>
            <div class="text-h5 font-weight-bold text-gradient">智慧校园学习系统</div>
            <div class="text-body-2 text-medium-emphasis mt-1">个性化学习路径推荐</div>
          </div>

          <v-tabs v-model="tab" bg-color="transparent" class="mb-4">
            <v-tab value="login" class="rounded-pill">登录</v-tab>
            <v-tab value="register" class="rounded-pill">注册</v-tab>
          </v-tabs>
          <v-window v-model="tab">
            <v-window-item value="login">
              <v-form ref="loginFormRef" @submit.prevent="handleLogin">
                <v-text-field 
                  v-model="loginForm.username" 
                  label="用户名" 
                  prepend-inner-icon="mdi-account" 
                  density="comfortable" 
                  variant="outlined" 
                  :rules="[v=>!!v||'请输入用户名']"
                  class="rounded-lg"
                />
                <v-text-field 
                  v-model="loginForm.password" 
                  label="密码" 
                  type="password" 
                  prepend-inner-icon="mdi-lock" 
                  density="comfortable" 
                  variant="outlined" 
                  :rules="[v=>!!v||'请输入密码']"
                  class="rounded-lg"
                />
                <v-btn 
                  type="submit" 
                  color="primary" 
                  block 
                  class="mt-4 rounded-pill btn-primary" 
                  :loading="loading"
                  height="48"
                >
                  <v-icon start>mdi-login</v-icon>
                  登录
                </v-btn>
              </v-form>
            </v-window-item>

            <v-window-item value="register">
              <v-form ref="registerFormRef" @submit.prevent="handleRegister">
                <v-text-field 
                  v-model="registerForm.username" 
                  label="用户名" 
                  prepend-inner-icon="mdi-account" 
                  density="comfortable" 
                  variant="outlined" 
                  :rules="[v=>!!v||'请输入用户名', v=> (v?.length>=3 && v?.length<=20) || '3-20个字符']"
                  class="rounded-lg"
                />
                <v-text-field 
                  v-model="registerForm.email" 
                  label="邮箱" 
                  prepend-inner-icon="mdi-email" 
                  density="comfortable" 
                  variant="outlined" 
                  :rules="[v=>!!v||'请输入邮箱']"
                  class="rounded-lg"
                />
                <v-text-field 
                  v-model="registerForm.password" 
                  label="密码" 
                  type="password" 
                  prepend-inner-icon="mdi-lock" 
                  density="comfortable" 
                  variant="outlined" 
                  :rules="[v=>!!v||'请输入密码', v=> (v?.length>=6) || '至少6位']"
                  class="rounded-lg"
                />
                <v-text-field 
                  v-model="registerForm.confirmPassword" 
                  label="确认密码" 
                  type="password" 
                  prepend-inner-icon="mdi-lock" 
                  density="comfortable" 
                  variant="outlined" 
                  :rules="[v=>!!v||'请确认密码', v=> v===registerForm.password || '两次输入不一致']"
                  class="rounded-lg"
                />
                <v-select 
                  v-model="registerForm.major" 
                  :items="majors" 
                  label="专业" 
                  density="comfortable" 
                  variant="outlined" 
                  :rules="[v=>!!v||'请选择专业']"
                  class="rounded-lg"
                />
                <v-select 
                  v-model="registerForm.grade" 
                  :items="grades" 
                  label="年级" 
                  density="comfortable" 
                  variant="outlined" 
                  :rules="[v=>!!v||'请选择年级']"
                  class="rounded-lg"
                />
                <v-btn 
                  type="submit" 
                  color="primary" 
                  block 
                  class="mt-4 rounded-pill btn-primary" 
                  :loading="loading"
                  height="48"
                >
                  <v-icon start>mdi-account-plus</v-icon>
                  注册
                </v-btn>
              </v-form>
            </v-window-item>
          </v-window>

          <div class="text-center mt-6">
            <v-chip color="info" variant="tonal" class="rounded-pill">
              <v-icon start size="small">mdi-information</v-icon>
              测试账号：student001 / password
            </v-chip>
          </div>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const tab = ref('login')
const loading = ref(false)
const loginFormRef = ref()
const registerFormRef = ref()

const loginForm = reactive({ username: '', password: '' })
const registerForm = reactive({ username: '', email: '', password: '', confirmPassword: '', major: '', grade: '' })

const majors = ['计算机科学与技术','软件工程','人工智能','数据科学与大数据技术','网络工程','信息安全']
const grades = ['2020','2021','2022','2023','2024']

const handleLogin = async () => {
  loading.value = true
  const result = await authStore.login(loginForm)
  loading.value = false
  if (result.success) router.push('/dashboard')
}

const handleRegister = async () => {
  loading.value = true
  const { confirmPassword, ...payload } = registerForm
  const result = await authStore.register(payload)
  loading.value = false
  if (result.success) tab.value = 'login'
}
</script>

<style scoped>
.absolute-fill {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: -1;
}

.gradient-bg {
  background: linear-gradient(135deg, #ff2442 0%, #ff6b9d 30%, #ff9f43 70%, #ffb142 100%);
}

.glass-effect {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.btn-primary {
  background: linear-gradient(45deg, #ff2442, #ff6b9d) !important;
  border: none !important;
  box-shadow: 0 8px 24px rgba(255, 36, 66, 0.3) !important;
  transition: all 0.3s ease !important;
}

.btn-primary:hover {
  transform: translateY(-2px) !important;
  box-shadow: 0 12px 32px rgba(255, 36, 66, 0.4) !important;
}

.text-gradient {
  background: linear-gradient(45deg, #ff2442, #ff6b9d);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
</style> 