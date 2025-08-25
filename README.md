# 智慧校园系统

一个基于Vue.js + Node.js的现代化智慧校园管理系统，提供课程管理、学习计划、用户管理、推荐系统等完整功能。

## 🚀 项目特色

- **前后端分离架构**：Vue.js 3 + Element Plus 前端，Node.js + Express 后端
- **双端管理**：用户端和管理员端，功能完整
- **响应式设计**：支持多设备访问，用户体验优秀
- **模块化设计**：清晰的代码结构，易于维护和扩展
- **实时数据**：所有数据从后端API获取，无硬编码模拟数据

## 📁 项目结构

```
graduation/
├── admin/                 # 管理后台前端
│   ├── src/
│   │   ├── views/        # 管理页面
│   │   ├── api/          # API接口
│   │   ├── stores/       # 状态管理
│   │   └── layouts/      # 布局组件
│   └── package.json
├── frontend/              # 用户端前端
│   ├── src/
│   │   ├── views/        # 用户页面
│   │   ├── api/          # API接口
│   │   ├── stores/       # 状态管理
│   │   └── components/   # 通用组件
│   └── package.json
├── backend/               # 后端服务
│   ├── routes/           # API路由
│   │   ├── admin-*.js    # 管理端API
│   │   └── *.js          # 用户端API
│   └── server.js         # 服务器入口
├── start-all.bat         # Windows启动脚本
├── start-all.sh          # Linux/Mac启动脚本
└── README.md
```

## 🛠️ 技术栈

### 前端
- **Vue.js 3** - 渐进式JavaScript框架
- **Element Plus** - Vue 3 UI组件库
- **Vite** - 现代化构建工具
- **Pinia** - Vue状态管理
- **Vue Router** - 官方路由管理器
- **Axios** - HTTP客户端

### 后端
- **Node.js** - JavaScript运行时
- **Express.js** - Web应用框架
- **CORS** - 跨域资源共享
- **Helmet** - 安全中间件
- **Morgan** - HTTP请求日志
- **Rate Limit** - 请求限流

## 🚀 快速开始

### 环境要求
- Node.js 18+
- npm 8+

### 一键启动（推荐）

#### Windows用户
```bash
# 双击运行
start-all.bat
```

#### Linux/Mac用户
```bash
# 添加执行权限
chmod +x start-all.sh

# 运行启动脚本
./start-all.sh
```

### 手动启动

#### 1. 启动后端服务
```bash
cd backend
npm install
npm start
# 后端服务运行在 http://localhost:3000
```

#### 2. 启动管理后台
```bash
cd admin
npm install
npm run dev
# 管理后台运行在 http://localhost:3001
```

#### 3. 启动用户前端
```bash
cd frontend
npm install
npm run dev
# 用户前端运行在 http://localhost:8080
```

## 📱 功能模块

### 用户端功能
- **仪表盘** - 学习进度概览
- **课程学习** - 浏览和选择课程
- **学习计划** - 制定个性化学习计划
- **推荐系统** - 智能学习资源推荐
- **成绩查询** - 查看学习成果
- **个人资料** - 管理个人信息

### 管理端功能
- **用户管理** - 学生账号管理
- **课程管理** - 课程信息维护
- **学习计划管理** - 计划模板管理
- **推荐资源管理** - 推荐内容管理
- **操作日志** - 系统操作记录
- **报表统计** - 学习数据分析
- **系统设置** - 系统配置管理

## 🔌 API接口

### 用户端API
- `POST /api/auth/login` - 用户登录
- `GET /api/courses` - 获取课程列表
- `GET /api/plan` - 获取学习计划
- `GET /api/recommendations` - 获取推荐资源
- `GET /api/scores` - 获取成绩信息

### 管理端API
- `POST /api/admin/auth/login` - 管理员登录
- `GET /api/admin/users` - 获取用户列表
- `GET /api/admin/courses` - 获取课程列表
- `GET /api/admin/plans` - 获取学习计划
- `GET /api/admin/recommendations` - 获取推荐资源
- `GET /api/admin/reports` - 获取统计报表

## 🔧 开发指南

### 添加新功能
1. 在 `backend/routes/` 中添加新的路由文件
2. 在 `backend/server.js` 中注册新路由
3. 在前端 `src/api/` 中添加对应的API调用
4. 在 `src/views/` 中创建新的页面组件

### 代码规范
- 使用ES6+语法
- 遵循Vue 3 Composition API规范
- 保持代码注释完整
- 统一错误处理方式

## 🐛 故障排除

### 常见问题

#### 1. 端口被占用
```bash
# 查看端口占用
netstat -ano | findstr :3000

# 结束进程
taskkill /PID <进程ID> /F
```

#### 2. 前端无法获取数据
- 检查后端服务是否启动
- 确认API接口地址正确
- 查看浏览器控制台错误信息
- 检查网络请求状态

#### 3. 依赖安装失败
```bash
# 清除npm缓存
npm cache clean --force

# 删除node_modules重新安装
rm -rf node_modules package-lock.json
npm install
```

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 🤝 贡献指南

欢迎提交Issue和Pull Request来帮助改进项目！

## 📞 联系方式

如有问题或建议，请通过以下方式联系：
- 提交GitHub Issue
- 发送邮件至项目维护者

---

**注意**：本项目已移除所有前端硬编码模拟数据，完全依赖后端API。如果页面显示空白，请检查后端服务是否正常运行。 