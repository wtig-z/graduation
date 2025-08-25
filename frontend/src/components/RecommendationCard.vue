<template>
  <v-card elevation="1" hover class="h-100 d-flex flex-column recommendation-card">
    <div class="image-container">
      <v-img :src="resource.image" height="160" cover />
      <div class="image-overlay">
        <v-chip 
          :color="getTypeColor(resource.type)" 
          size="small" 
          variant="flat"
        >
          {{ getTypeText(resource.type) }}
        </v-chip>
      </div>
    </div>
    
    <v-card-text class="flex-grow-1 pa-4">
      <div class="d-flex align-center justify-space-between mb-3">
        <div class="text-subtitle-1 font-weight-bold text-truncate">{{ resource.title }}</div>
      </div>
      
      <div class="text-body-2 text-medium-emphasis mb-3 line-clamp-2">{{ resource.description }}</div>
      
      <div class="d-flex align-center justify-space-between mb-3">
        <v-chip 
          :color="getDifficultyColor(resource.difficulty)" 
          size="x-small" 
          variant="outlined"
        >
          {{ resource.difficulty }}
        </v-chip>
        <div class="text-caption text-medium-emphasis d-flex align-center">
          <v-icon size="16" class="mr-1">mdi-clock-outline</v-icon>
          {{ resource.duration }}
        </div>
      </div>
    </v-card-text>
    
    <v-card-actions class="pa-4 pt-0">
      <v-btn 
        variant="outlined" 
        size="small" 
        @click="$emit('view-detail', resource)"
        class="flex-grow-1 mr-2"
        color="primary"
      >
        <v-icon start size="small">mdi-eye</v-icon>
        查看详情
      </v-btn>
      <v-btn 
        color="primary" 
        size="small" 
        @click="$emit('add-to-plan', resource)"
        class="flex-grow-1"
      >
        <v-icon start size="small">mdi-plus</v-icon>
        加入计划
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup>
defineProps({
  resource: {
    type: Object,
    required: true
  }
})

defineEmits(['view-detail', 'add-to-plan'])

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

const getDifficultyColor = (difficulty) => {
  const colors = {
    '初级': 'success',
    '中级': 'warning',
    '高级': 'error'
  }
  return colors[difficulty] || 'grey'
}
</script>

<style scoped>
/* 传统网页风格推荐卡片样式 */

.recommendation-card {
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  transition: all 0.2s ease;
  background: #ffffff;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.recommendation-card:hover {
  border-color: #1976d2;
  box-shadow: 0 2px 8px rgba(25, 118, 210, 0.15);
}

.image-container {
  position: relative;
  overflow: hidden;
}

.image-container .v-img {
  border-radius: 4px 4px 0 0;
}

.image-overlay {
  position: absolute;
  top: 8px;
  right: 8px;
}

.image-overlay .v-chip {
  font-size: 0.75rem;
  font-weight: 500;
  border-radius: 4px;
}

.v-card-text {
  flex-grow: 1;
  padding: 16px;
}

.v-card-text .text-subtitle-1 {
  color: #212121;
  font-weight: 600;
  line-height: 1.4;
  margin-bottom: 12px;
}

.v-card-text .text-body-2 {
  color: #757575;
  line-height: 1.5;
  margin-bottom: 16px;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.v-card-actions {
  padding: 16px;
  padding-top: 0;
  border-top: 1px solid #f0f0f0;
}

.v-btn {
  text-transform: none;
  font-weight: 500;
  border-radius: 4px;
  font-size: 0.875rem;
}

.v-btn--variant-outlined {
  border-width: 1px;
}

.v-btn--variant-outlined:hover {
  background: rgba(25, 118, 210, 0.04);
}

.v-chip {
  border-radius: 4px;
  font-weight: 500;
}

.v-chip--size-x-small {
  font-size: 0.75rem;
  height: 20px;
}

.text-caption {
  color: #757575;
  font-size: 0.75rem;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .v-card-text {
    padding: 12px;
  }
  
  .v-card-actions {
    padding: 12px;
    padding-top: 0;
  }
  
  .v-btn {
    font-size: 0.8rem;
    padding: 0 12px;
  }
}

@media (max-width: 600px) {
  .image-container .v-img {
    height: 120px;
  }
  
  .v-card-text .text-subtitle-1 {
    font-size: 1rem;
  }
  
  .v-card-text .text-body-2 {
    font-size: 0.875rem;
  }
}

/* 传统网页的颜色方案 */
:root {
  --card-border: #e0e0e0;
  --card-hover-border: #1976d2;
  --card-hover-shadow: rgba(25, 118, 210, 0.15);
  --text-primary: #212121;
  --text-secondary: #757575;
  --border-light: #f0f0f0;
}

/* 应用颜色变量 */
.recommendation-card {
  border-color: var(--card-border);
}

.recommendation-card:hover {
  border-color: var(--card-hover-border);
  box-shadow: 0 2px 8px var(--card-hover-shadow);
}

.v-card-text .text-subtitle-1 {
  color: var(--text-primary);
}

.v-card-text .text-body-2 {
  color: var(--text-secondary);
}

.v-card-actions {
  border-top-color: var(--border-light);
}

.text-caption {
  color: var(--text-secondary);
}
</style> 