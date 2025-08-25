<template>
  <div class="admin-layout">
    <!-- 头部 -->
    <header class="admin-header">
      <div class="logo">
        <el-icon size="24"><School /></el-icon>
        智慧校园系统 - 后台管理
      </div>
      
      <div class="user-info">
        <el-dropdown @command="handleCommand">
          <span class="user-dropdown">
            <el-avatar :size="32" :src="adminInfo.avatar">
              {{ adminInfo.username?.charAt(0)?.toUpperCase() }}
            </el-avatar>
            <span style="margin-left: 8px;">{{ adminInfo.username }}</span>
            <el-icon><ArrowDown /></el-icon>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="profile">个人资料</el-dropdown-item>
              <el-dropdown-item command="logout" divided>退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </header>
    
    <!-- 主体内容 -->
    <div class="admin-content">
      <!-- 侧边栏 -->
      <aside class="admin-sidebar">
        <el-menu
          :default-active="activeMenu"
          class="admin-menu"
          @select="handleMenuSelect"
        >
          <el-menu-item index="/">
            <el-icon><DataBoard /></el-icon>
            <span>仪表盘</span>
          </el-menu-item>
          
          <el-sub-menu index="user">
            <template #title>
              <el-icon><User /></el-icon>
              <span>用户管理</span>
            </template>
            <el-menu-item index="/users">学生用户</el-menu-item>
            <el-menu-item index="/admins">管理员</el-menu-item>
          </el-sub-menu>
          
          <el-sub-menu index="content">
            <template #title>
              <el-icon><Document /></el-icon>
              <span>内容管理</span>
            </template>
            <el-menu-item index="/courses">课程管理</el-menu-item>
            <el-menu-item index="/recommendations">推荐资源</el-menu-item>
            <el-menu-item index="/plans">学习计划</el-menu-item>
          </el-sub-menu>
          
          <el-sub-menu index="system">
            <template #title>
              <el-icon><Setting /></el-icon>
              <span>系统管理</span>
            </template>
            <el-menu-item index="/reports">报表统计</el-menu-item>
            <el-menu-item index="/logs">操作日志</el-menu-item>
            <el-menu-item index="/settings">系统设置</el-menu-item>
          </el-sub-menu>
        </el-menu>
      </aside>
      
      <!-- 主内容区 -->
      <main class="admin-main">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessageBox } from 'element-plus'
import { useAuthStore } from '@/stores/auth'
import {
  School,
  User,
  Document,
  Setting,
  DataBoard,
  ArrowDown
} from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const adminInfo = computed(() => authStore.adminInfo)
const activeMenu = computed(() => route.path)

const handleCommand = async (command) => {
  if (command === 'logout') {
    try {
      await ElMessageBox.confirm('确定要退出登录吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
      
      await authStore.logout()
      router.push('/login')
    } catch {
      // 用户取消
    }
  } else if (command === 'profile') {
    // 跳转到个人资料页面
    ElMessage.info('个人资料功能开发中...')
  }
}

const handleMenuSelect = (index) => {
  router.push(index)
}

onMounted(() => {
  // 设置页面标题
  document.title = '智慧校园系统 - 后台管理'
})
</script>

<style scoped>
.admin-content {
  display: flex;
  height: calc(100vh - 60px);
}

.admin-sidebar {
  width: 250px;
  flex-shrink: 0;
}

.admin-main {
  flex: 1;
  overflow-y: auto;
}

.user-dropdown {
  display: flex;
  align-items: center;
  cursor: pointer;
  color: white;
}

.admin-menu {
  height: 100%;
}

.admin-menu .el-menu-item,
.admin-menu .el-sub-menu__title {
  height: 50px;
  line-height: 50px;
}

.admin-menu .el-menu-item .el-icon,
.admin-menu .el-sub-menu__title .el-icon {
  margin-right: 12px;
  font-size: 18px;
}
</style> 