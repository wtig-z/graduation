# 智慧校园系统 - 后台管理系统

## 项目概述

这是一个基于Vue3 + Element Plus的智慧校园系统后台管理系统，为系统运维、教务管理、内容审核、数据监控提供统一的管理界面。

## 功能特性

### 🎯 核心功能
- **系统登录与权限管理**：基于JWT + RBAC的权限控制系统
- **仪表盘**：系统概览、实时监控、告警配置
- **用户管理**：学生用户列表、详情查看、状态管理、批量操作
- **课程管理**：课程信息管理、上下线操作、知识点关联
- **推荐资源管理**：推荐类型管理、资源库管理、推荐策略配置
- **学习计划管理**：计划模板管理、用户计划监控
- **报表统计**：学习统计报表、活跃度报表、自定义SQL报表
- **操作日志**：完整的操作审计日志

### 🔐 权限角色
- **super_admin**：超级管理员，拥有所有权限
- **admin**：系统管理员，管理大部分基础数据
- **content_manager**：内容编辑，管理推荐资源、课程、标签
- **analyst**：数据分析员，只读报表、导出

## 技术栈

### 前端
- **Vue 3**：使用Composition API
- **Element Plus**：UI组件库
- **Vue Router 4**：路由管理
- **Pinia**：状态管理
- **Axios**：HTTP请求
- **ECharts**：数据可视化
- **Vite**：构建工具

### 后端
- **Node.js + Express**：服务器框架
- **JWT**：身份认证
- **RBAC**：基于角色的访问控制

## 快速开始

### 环境要求
- Node.js 18.0.0+
- npm 或 yarn

### 安装依赖
```bash
cd admin
npm install
```

### 启动开发服务器
```bash
npm run dev
```

系统将在 http://localhost:3001 启动

### 构建生产版本
```bash
npm run build
```

## 默认账号

系统预设了两个管理员账号用于测试：

1. **超级管理员**
   - 用户名：`superadmin`
   - 密码：`password`
   - 权限：所有权限

2. **系统管理员**
   - 用户名：`admin`
   - 密码：`password`
   - 权限：除超级权限外的管理权限

## 项目结构

```
admin/
├── src/
│   ├── api/           # API接口
│   ├── components/    # 公共组件
│   ├── layouts/       # 布局组件
│   ├── router/        # 路由配置
│   ├── stores/        # 状态管理
│   ├── views/         # 页面组件
│   ├── App.vue        # 根组件
│   └── main.js        # 入口文件
├── index.html         # HTML模板
├── package.json       # 项目配置
├── vite.config.js     # Vite配置
└── README.md          # 项目说明
```

## 主要页面

### 1. 仪表盘 (/)
- 系统概览数据
- 实时监控指标
- 服务健康状态
- 系统告警信息

### 2. 用户管理 (/users)
- 学生用户列表
- 用户详情查看
- 状态管理（锁定/解锁）
- 批量操作
- 数据导出

### 3. 课程管理 (/courses)
- 课程列表管理
- 课程信息编辑
- 状态管理（上线/下线/草稿）
- 知识点关联
- 课程统计

### 4. 推荐资源管理 (/recommendations)
- 推荐类型管理
- 资源库管理
- 推荐策略配置
- 内容审核

### 5. 学习计划管理 (/plans)
- 计划模板管理
- 用户计划监控
- 进度跟踪

### 6. 报表统计 (/reports)
- 学习统计报表
- 活跃度报表
- 自定义查询

### 7. 操作日志 (/logs)
- 操作审计日志
- 日志统计分析
- 日志导出

## API接口

### 认证接口
- `POST /api/admin/auth/login` - 管理员登录
- `POST /api/admin/auth/logout` - 管理员登出
- `GET /api/admin/auth/profile` - 获取管理员信息

### 用户管理接口
- `GET /api/admin/users` - 获取用户列表
- `GET /api/admin/users/:id` - 获取用户详情
- `PUT /api/admin/users/:id/status` - 更新用户状态
- `PUT /api/admin/users/:id/profile` - 更新用户资料
- `POST /api/admin/users/batch` - 批量操作

### 课程管理接口
- `GET /api/admin/courses` - 获取课程列表
- `GET /api/admin/courses/:id` - 获取课程详情
- `POST /api/admin/courses` - 创建课程
- `PUT /api/admin/courses/:id` - 更新课程
- `PUT /api/admin/courses/:id/status` - 更新课程状态

### 仪表盘接口
- `GET /api/admin/dashboard/overview` - 获取系统概览
- `GET /api/admin/dashboard/monitoring` - 获取监控数据

## 开发指南

### 添加新页面
1. 在 `src/views/` 目录下创建新的页面组件
2. 在 `src/router/index.js` 中添加路由配置
3. 在侧边栏菜单中添加对应的菜单项

### 添加新API接口
1. 在 `src/api/admin.js` 中添加新的API方法
2. 在对应的页面组件中调用API

### 权限控制
使用 `useAuthStore` 中的 `hasPermission` 方法进行权限检查：

```javascript
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
if (authStore.hasPermission('user:write')) {
  // 有权限执行操作
}
```

## 部署说明

### 开发环境
```bash
npm run dev
```

### 生产环境
```bash
npm run build
npm run preview
```

### 环境变量配置
创建 `.env` 文件配置环境变量：

```env
VITE_API_BASE_URL=/api
VITE_APP_TITLE=智慧校园系统
```

## 注意事项

1. **权限管理**：所有管理端接口均需校验登录态和角色权限
2. **数据安全**：敏感操作会记录操作日志
3. **响应式设计**：系统支持移动端和桌面端
4. **错误处理**：统一的错误处理和用户提示

## 技术支持

如有问题或建议，请联系开发团队。

---

**版本**：v1.0.0  
**最后更新**：2024年1月 