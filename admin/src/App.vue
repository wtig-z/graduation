<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()

onMounted(async () => {
  // 如果已登录，获取用户信息
  if (authStore.isAuthenticated) {
    await authStore.getProfile()
  }
})
</script>

<style>
#app {
  height: 100%;
}
</style> 