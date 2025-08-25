<template>
  <div class="system-settings">
    <el-card>
      <template #header>
        <span>系统设置</span>
      </template>
      
      <el-form :model="settings" label-width="120px" style="max-width: 600px;">
        <el-form-item label="系统名称">
          <el-input v-model="settings.systemName" />
        </el-form-item>
        
        <el-form-item label="系统版本">
          <el-input v-model="settings.version" disabled />
        </el-form-item>
        
        <el-form-item label="管理员邮箱">
          <el-input v-model="settings.adminEmail" />
        </el-form-item>
        
        <el-form-item label="最大上传大小">
          <el-input-number v-model="settings.maxUploadSize" :min="1" :max="100" />
          <span style="margin-left: 10px;">MB</span>
        </el-form-item>
        
        <el-form-item label="会话超时时间">
          <el-input-number v-model="settings.sessionTimeout" :min="10" :max="1440" />
          <span style="margin-left: 10px;">分钟</span>
        </el-form-item>
        
        <el-form-item label="启用注册">
          <el-switch v-model="settings.enableRegistration" />
        </el-form-item>
        
        <el-form-item label="启用邮件通知">
          <el-switch v-model="settings.enableEmailNotification" />
        </el-form-item>
        
        <el-form-item label="维护模式">
          <el-switch v-model="settings.maintenanceMode" />
        </el-form-item>
        
        <el-form-item label="系统描述">
          <el-input v-model="settings.description" type="textarea" :rows="3" />
        </el-form-item>
        
        <el-form-item>
          <el-button type="primary" @click="handleSave">保存设置</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
    
    <el-card style="margin-top: 20px;">
      <template #header>
        <span>系统信息</span>
      </template>
      
      <el-descriptions :column="2" border>
        <el-descriptions-item label="Node.js 版本">{{ systemInfo.nodeVersion }}</el-descriptions-item>
        <el-descriptions-item label="数据库版本">{{ systemInfo.dbVersion }}</el-descriptions-item>
        <el-descriptions-item label="服务器时间">{{ systemInfo.serverTime }}</el-descriptions-item>
        <el-descriptions-item label="运行时长">{{ systemInfo.uptime }}</el-descriptions-item>
        <el-descriptions-item label="内存使用">{{ systemInfo.memoryUsage }}</el-descriptions-item>
        <el-descriptions-item label="CPU 使用率">{{ systemInfo.cpuUsage }}</el-descriptions-item>
      </el-descriptions>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'

const settings = ref({
  systemName: '智慧校园管理系统',
  version: '1.0.0',
  adminEmail: 'admin@example.com',
  maxUploadSize: 10,
  sessionTimeout: 30,
  enableRegistration: true,
  enableEmailNotification: false,
  maintenanceMode: false,
  description: '智慧校园管理系统，提供课程管理、用户管理、学习计划等功能。'
})

const systemInfo = ref({
  nodeVersion: 'v18.17.0',
  dbVersion: 'MySQL 8.0.33',
  serverTime: new Date().toLocaleString(),
  uptime: '3天 12小时 30分钟',
  memoryUsage: '256MB / 2GB',
  cpuUsage: '15%'
})

const originalSettings = ref({})

const loadSettings = async () => {
  try {
    // 这里应该从后端加载设置
    originalSettings.value = JSON.parse(JSON.stringify(settings.value))
  } catch (error) {
    ElMessage.error('加载设置失败')
  }
}

const handleSave = async () => {
  try {
    // 这里应该保存到后端
    ElMessage.success('设置保存成功')
    originalSettings.value = JSON.parse(JSON.stringify(settings.value))
  } catch (error) {
    ElMessage.error('保存设置失败')
  }
}

const handleReset = () => {
  settings.value = JSON.parse(JSON.stringify(originalSettings.value))
  ElMessage.info('设置已重置')
}

onMounted(() => {
  loadSettings()
})
</script>

<style scoped>
.system-settings {
  padding: 20px;
}
</style> 