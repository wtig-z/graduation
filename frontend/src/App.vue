<template>
  <v-app>
    <!-- 小红书风格顶部导航栏 -->
    <v-app-bar elevation="0" color="surface" class="glass-effect" height="64">
      <v-app-bar-title class="font-weight-bold text-gradient">
        <v-icon color="primary" class="mr-2">mdi-heart</v-icon>
        智慧校园学习系统
      </v-app-bar-title>
      <v-spacer />
      <div class="d-flex align-center">
        <v-btn icon to="/dashboard" variant="text" class="mx-1">
          <v-icon>mdi-home-outline</v-icon>
        </v-btn>
        <v-btn icon to="/courses" variant="text" class="mx-1">
          <v-icon>mdi-book-outline</v-icon>
        </v-btn>
        <v-btn icon to="/scores" variant="text" class="mx-1">
          <v-icon>mdi-chart-line</v-icon>
        </v-btn>
        <v-btn icon to="/recommendations" variant="text" class="mx-1">
          <v-icon>mdi-star-outline</v-icon>
        </v-btn>
        <v-btn icon to="/plan" variant="text" class="mx-1">
          <v-icon>mdi-calendar-outline</v-icon>
        </v-btn>
        <v-btn icon to="/profile" variant="text" class="mx-1">
          <v-icon>mdi-account-circle-outline</v-icon>
        </v-btn>
      </div>
    </v-app-bar>

    <v-main class="gradient-bg-light">
      <router-view />
    </v-main>

    <!-- 小红书风格底部导航 -->
    <v-bottom-navigation 
      grow 
      color="primary" 
      app 
      class="glass-effect"
      height="80"
    >
      <v-btn to="/dashboard" variant="text" class="rounded-xl">
        <v-icon size="24">mdi-home-outline</v-icon>
        <span class="text-caption font-weight-medium">首页</span>
      </v-btn>
      <v-btn to="/courses" variant="text" class="rounded-xl">
        <v-icon size="24">mdi-book-outline</v-icon>
        <span class="text-caption font-weight-medium">课程</span>
      </v-btn>
      <v-btn to="/scores" variant="text" class="rounded-xl">
        <v-icon size="24">mdi-chart-line</v-icon>
        <span class="text-caption font-weight-medium">成绩</span>
      </v-btn>
      <v-btn to="/recommendations" variant="text" class="rounded-xl">
        <v-icon size="24">mdi-star-outline</v-icon>
        <span class="text-caption font-weight-medium">推荐</span>
      </v-btn>
      <v-btn to="/plan" variant="text" class="rounded-xl">
        <v-icon size="24">mdi-calendar-outline</v-icon>
        <span class="text-caption font-weight-medium">计划</span>
      </v-btn>
      <v-btn to="/profile" variant="text" class="rounded-xl">
        <v-icon size="24">mdi-account-circle-outline</v-icon>
        <span class="text-caption font-weight-medium">我的</span>
      </v-btn>
    </v-bottom-navigation>
  </v-app>
</template>

<script>
export default { name: 'App' }
</script>

<style>
html, body, #app { height: 100%; }
.v-application { background: transparent; }
</style> 