import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

// Vuetify
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi'
import '@mdi/font/css/materialdesignicons.css'

import './style.css'

const vuetify = createVuetify({
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: {
          primary: '#ff2442', // 小红书主色调 - 粉红色
          secondary: '#ff6b9d', // 小红书辅助色 - 浅粉色
          surface: '#ffffff',
          background: '#fef6f6', // 小红书背景色 - 浅粉背景
          success: '#00c896', // 小红书绿色
          warning: '#ff9f43', // 小红书橙色
          error: '#ff4757', // 小红书红色
          info: '#3742fa', // 小红书蓝色
          // 小红书特色色彩
          'pink-light': '#ffeef2',
          'pink-medium': '#ffb3c7',
          'orange-light': '#fff3e0',
          'purple-light': '#f3e5f5'
        }
      }
    }
  },
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: { mdi }
  }
})

createApp(App)
  .use(createPinia())
  .use(router)
  .use(vuetify)
  .mount('#app') 