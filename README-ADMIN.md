# 智慧校园系统 - 管理后台

管理后台是智慧校园系统的核心管理模块，提供完整的系统管理功能，包括用户管理、课程管理、学习计划管理、推荐资源管理等。

## 🚀 功能特性

- **完整的用户管理**：学生账号管理、状态控制、批量操作
- **课程信息管理**：课程CRUD、状态管理、分类管理
- **学习计划管理**：计划模板、难度分级、目标设定
- **推荐资源管理**：智能推荐、优先级控制、效果统计
- **操作日志记录**：完整的系统操作审计
- **数据报表分析**：学习统计、用户活跃度、趋势分析
- **系统设置管理**：系统配置、权限控制、安全设置

## 🛠️ 技术架构

### 前端技术
- **Vue.js 3** - 渐进式JavaScript框架
- **Element Plus** - 企业级UI组件库
- **Vite** - 现代化构建工具
- **Pinia** - Vue状态管理
- **Vue Router 4** - 官方路由管理器
- **Axios** - HTTP客户端

### 后端技术
- **Node.js** - JavaScript运行时
- **Express.js** - Web应用框架
- **JWT** - 身份认证
- **中间件** - CORS、Helmet、Morgan、Rate Limit

## 📁 项目结构

```
admin/
├── src/
│   ├── api/               # API接口定义
│   │   ├── admin.js       # 管理端API
│   │   └── request.js     # 请求配置
│   ├── components/        # 通用组件
│   ├── layouts/           # 布局组件
│   │   └── AdminLayout.vue # 管理后台布局
│   ├── router/            # 路由配置
│   │   └── index.js       # 路由定义
│   ├── stores/            # 状态管理
│   │   └── auth.js        # 认证状态
│   ├── views/             # 页面组件
│   │   ├── Dashboard.vue      # 仪表盘
│   │   ├── UserManagement.vue # 用户管理
│   │   ├── CourseManagement.vue # 课程管理
│   │   ├── PlanManagement.vue   # 学习计划管理
│   │   ├── RecommendationManagement.vue # 推荐资源管理
│   │   ├── OperationLogs.vue   # 操作日志
│   │   ├── Reports.vue         # 报表统计
│   │   └── SystemSettings.vue  # 系统设置
│   ├── App.vue            # 根组件
│   ├── main.js            # 入口文件
│   └── style.css          # 全局样式
├── public/                # 静态资源
├── index.html             # HTML模板
├── package.json           # 依赖配置
├── vite.config.js         # Vite配置
└── README.md              # 项目说明
```

## 🚀 快速开始

### 环境要求
- Node.js 18+
- npm 8+

### 安装依赖
```bash
cd admin
npm install
```

### 启动开发服务器
```bash
npm run dev
```

管理后台将在 http://localhost:3001 启动

### 构建生产版本
```bash
npm run build
```

## 📱 功能模块详解

### 1. 仪表盘 (Dashboard)
- **系统概览**：用户统计、课程统计、活跃度统计
- **实时监控**：API性能、服务健康状态、系统告警
- **趋势分析**：用户增长、学习完成率、推荐效果

### 2. 用户管理 (UserManagement)
- **用户列表**：分页显示、搜索筛选、状态管理
- **用户详情**：完整信息、学习画像、活动记录
- **批量操作**：批量状态更新、资料修改、密码重置
- **数据导出**：CSV格式导出、自定义筛选

### 3. 课程管理 (CourseManagement)
- **课程列表**：课程信息、状态管理、分类筛选
- **课程操作**：新增课程、编辑信息、状态切换
- **课程详情**：完整信息、学习目标、考核方式
- **数据统计**：学生数量、完成率、受欢迎程度

### 4. 学习计划管理 (PlanManagement)
- **计划列表**：计划模板、难度分级、状态管理
- **计划详情**：学习目标、模块分解、前置要求
- **模板管理**：标准模板、快速创建、批量应用
- **效果分析**：完成率、学习时长、用户反馈

### 5. 推荐资源管理 (RecommendationManagement)
- **资源列表**：推荐内容、类型管理、优先级控制
- **资源操作**：新增推荐、编辑信息、状态管理
- **策略配置**：推荐算法、目标用户、效果评估
- **数据统计**：点击率、转化率、用户满意度

### 6. 操作日志 (OperationLogs)
- **日志记录**：用户操作、系统事件、错误记录
- **日志查询**：时间范围、操作类型、用户筛选
- **日志分析**：操作频率、异常检测、安全审计
- **数据导出**：日志导出、格式选择、批量下载

### 7. 报表统计 (Reports)
- **学习统计**：用户活跃度、课程完成率、学习时长
- **活动分析**：页面访问、用户行为、留存率
- **自定义报表**：指标选择、维度分析、数据筛选
- **报表导出**：多种格式、定时生成、邮件推送

### 8. 系统设置 (SystemSettings)
- **基础配置**：系统名称、版本信息、联系方式
- **功能开关**：注册控制、通知设置、维护模式
- **安全设置**：会话超时、上传限制、访问控制
- **系统监控**：性能指标、资源使用、运行状态

## 🔌 API接口

### 认证接口
- `POST /api/admin/auth/login` - 管理员登录
- `POST /api/admin/auth/logout` - 管理员登出
- `GET /api/admin/auth/profile` - 获取管理员信息

### 用户管理接口
- `GET /api/admin/users` - 获取用户列表
- `GET /api/admin/users/:id` - 获取用户详情
- `PUT /api/admin/users/:id/status` - 更新用户状态
- `PUT /api/admin/users/:id/profile` - 更新用户资料
- `POST /api/admin/users/reset-password` - 重置用户密码
- `GET /api/admin/users/majors` - 获取专业列表
- `GET /api/admin/users/grades` - 获取年级列表
- `POST /api/admin/users/batch` - 批量操作
- `GET /api/admin/users/export/csv` - 导出用户数据

### 课程管理接口
- `GET /api/admin/courses` - 获取课程列表
- `GET /api/admin/courses/:id` - 获取课程详情
- `POST /api/admin/courses` - 创建课程
- `PUT /api/admin/courses/:id` - 更新课程
- `PUT /api/admin/courses/:id/status` - 更新课程状态
- `DELETE /api/admin/courses/:id` - 删除课程
- `GET /api/admin/courses/export/csv` - 导出课程数据

### 学习计划管理接口
- `GET /api/admin/plans` - 获取学习计划列表
- `GET /api/admin/plans/:id` - 获取学习计划详情
- `POST /api/admin/plans` - 创建学习计划
- `PUT /api/admin/plans/:id` - 更新学习计划
- `PUT /api/admin/plans/:id/status` - 更新计划状态
- `DELETE /api/admin/plans/:id` - 删除学习计划
- `GET /api/admin/plans/templates` - 获取计划模板

### 推荐资源管理接口
- `GET /api/admin/recommendations` - 获取推荐资源列表
- `GET /api/admin/recommendations/:id` - 获取推荐资源详情
- `POST /api/admin/recommendations` - 创建推荐资源
- `PUT /api/admin/recommendations/:id` - 更新推荐资源
- `PUT /api/admin/recommendations/:id/status` - 更新资源状态
- `DELETE /api/admin/recommendations/:id` - 删除推荐资源
- `GET /api/admin/recommendations/types` - 获取推荐类型
- `GET /api/admin/recommendations/strategies` - 获取推荐策略

### 报表统计接口
- `GET /api/admin/reports/learning` - 获取学习统计报表
- `GET /api/admin/reports/activity` - 获取活动统计报表
- `GET /api/admin/reports/custom` - 获取自定义报表
- `GET /api/admin/reports/export` - 导出报表数据
- `GET /api/admin/reports/config` - 获取报表配置

## 🔧 开发指南

### 添加新页面
1. 在 `src/views/` 中创建新的Vue组件
2. 在 `src/router/index.js` 中添加路由配置
3. 在 `src/layouts/AdminLayout.vue` 中添加菜单项
4. 在 `src/api/admin.js` 中添加对应的API调用

### 添加新API
1. 在 `backend/routes/` 中创建新的路由文件
2. 在 `backend/server.js` 中注册新路由
3. 在前端 `src/api/admin.js` 中添加API调用方法

### 状态管理
使用Pinia进行状态管理，主要管理：
- 用户认证状态
- 页面加载状态
- 用户权限信息
- 系统配置信息

### 错误处理
统一的错误处理机制：
- API请求错误
- 网络连接错误
- 权限验证错误
- 数据验证错误

## 🎨 UI组件

### Element Plus组件
- **布局组件**：Container、Grid、Divider
- **导航组件**：Menu、Breadcrumb、Tabs
- **表单组件**：Form、Input、Select、DatePicker
- **数据展示**：Table、Card、Descriptions、Timeline
- **反馈组件**：Message、MessageBox、Notification
- **其他组件**：Dialog、Drawer、Loading、Pagination

### 自定义组件
- **AdminLayout**：管理后台主布局
- **PageHeader**：页面标题和描述
- **StatsGrid**：统计卡片网格
- **ContentCard**：内容卡片容器

## 🔒 安全特性

### 身份认证
- JWT Token认证
- 会话超时控制
- 自动登出机制

### 权限控制
- 基于角色的访问控制
- 操作权限验证
- 敏感操作确认

### 数据安全
- 输入数据验证
- SQL注入防护
- XSS攻击防护
- CSRF防护

## 📊 性能优化

### 前端优化
- 组件懒加载
- 图片懒加载
- 代码分割
- 缓存策略

### 后端优化
- 数据库查询优化
- 缓存机制
- 限流控制
- 错误处理

## 🐛 故障排除

### 常见问题

#### 1. 页面无法加载
- 检查后端服务是否启动
- 确认API接口地址正确
- 查看浏览器控制台错误

#### 2. 数据无法获取
- 检查网络请求状态
- 确认API返回格式
- 查看后端日志

#### 3. 权限验证失败
- 检查登录状态
- 确认Token有效性
- 验证用户权限

### 调试技巧
- 使用浏览器开发者工具
- 查看网络请求详情
- 检查Vue组件状态
- 查看后端服务日志

## 📈 监控和日志

### 前端监控
- 页面加载性能
- 用户操作行为
- 错误日志记录
- 性能指标统计

### 后端监控
- API响应时间
- 错误率统计
- 资源使用情况
- 服务健康状态

## 🔮 未来规划

### 功能扩展
- [ ] 实时通知系统
- [ ] 移动端适配
- [ ] 多语言支持
- [ ] 主题定制

### 技术升级
- [ ] 微前端架构
- [ ] 实时通信
- [ ] 性能监控
- [ ] 自动化测试

---

**注意**：管理后台已完全移除硬编码模拟数据，所有数据均从后端API获取。如果页面显示异常，请检查后端服务状态和API接口。 