# 🔌 智慧校园系统 - API接口文档

## 📖 文档信息

- **文档版本**：v1.0.0
- **基础URL**：`http://localhost:3000/api`
- **认证方式**：JWT Bearer Token
- **数据格式**：JSON
- **字符编码**：UTF-8

## 🔐 认证说明

### Token格式
```
Authorization: Bearer <token>
```

### Token获取
通过登录接口获取，有效期24小时

### Token刷新
Token过期后需要重新登录

## 📋 接口列表

### 1. 用户认证模块

#### 1.1 用户登录
**接口地址**：`POST /auth/login`

**请求参数**：
```json
{
  "username": "string",     // 用户名，必填
  "password": "string"      // 密码，必填
}
```

**响应示例**：
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "student001",
    "email": "student001@university.edu.cn",
    "role": "student",
    "profile": {
      "major": "计算机科学与技术",
      "grade": "2023",
      "interests": ["人工智能", "大数据"],
      "signature": "热爱编程，追求技术卓越"
    }
  }
}
```

**错误响应**：
```json
{
  "error": "用户名或密码错误"
}
```

#### 1.2 用户注册
**接口地址**：`POST /auth/register`

**请求参数**：
```json
{
  "username": "string",     // 用户名，3-20字符，必填
  "password": "string",     // 密码，最少6位，必填
  "email": "string",        // 邮箱，有效格式，必填
  "major": "string",        // 专业，必填
  "grade": "string"         // 年级，必填
}
```

**响应示例**：
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 2,
    "username": "newuser",
    "email": "newuser@university.edu.cn",
    "role": "student",
    "profile": {
      "major": "软件工程",
      "grade": "2024",
      "interests": [],
      "signature": ""
    }
  }
}
```

**错误响应**：
```json
{
  "error": "用户名已存在"
}
```

#### 1.3 Token验证
**接口地址**：`GET /auth/verify`

**请求头**：
```
Authorization: Bearer <token>
```

**响应示例**：
```json
{
  "user": {
    "id": 1,
    "username": "student001",
    "email": "student001@university.edu.cn",
    "role": "student",
    "profile": {
      "major": "计算机科学与技术",
      "grade": "2023",
      "interests": ["人工智能", "大数据"],
      "signature": "热爱编程，追求技术卓越"
    }
  }
}
```

**错误响应**：
```json
{
  "error": "未提供token"
}
```

### 2. 用户画像模块

#### 2.1 获取用户资料
**接口地址**：`GET /profile`

**请求头**：
```
Authorization: Bearer <token>
```

**响应示例**：
```json
{
  "profile": {
    "major": "计算机科学与技术",
    "grade": "2023",
    "interests": ["人工智能", "大数据"],
    "signature": "热爱编程，追求技术卓越",
    "careerGoal": "软件工程师",
    "avatar": "https://via.placeholder.com/150"
  }
}
```

#### 2.2 更新用户资料
**接口地址**：`PUT /profile`

**请求头**：
```
Authorization: Bearer <token>
```

**请求参数**：
```json
{
  "major": "string",        // 专业，可选
  "grade": "string",        // 年级，可选
  "interests": ["string"],  // 兴趣标签数组，可选
  "signature": "string",    // 个性签名，最大200字符，可选
  "careerGoal": "string",   // 职业目标，可选
  "avatar": "string"        // 头像URL，可选
}
```

**响应示例**：
```json
{
  "message": "资料更新成功",
  "profile": {
    "major": "软件工程",
    "grade": "2024",
    "interests": ["前端开发", "UI设计"],
    "signature": "追求用户体验的完美",
    "careerGoal": "前端工程师",
    "avatar": "https://via.placeholder.com/150"
  }
}
```

#### 2.3 上传头像
**接口地址**：`POST /profile/avatar`

**请求头**：
```
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

**请求参数**：
```
avatar: File    // 头像文件，必填
```

**响应示例**：
```json
{
  "message": "头像上传成功",
  "avatar": "https://via.placeholder.com/150"
}
```

#### 2.4 获取兴趣标签
**接口地址**：`GET /profile/interests`

**响应示例**：
```json
{
  "interests": [
    "人工智能", "大数据", "机器学习", "深度学习",
    "计算机视觉", "自然语言处理", "区块链", "云计算",
    "物联网", "网络安全", "软件工程", "算法设计",
    "数据库", "操作系统", "网络编程", "移动开发",
    "前端开发", "后端开发", "全栈开发", "DevOps",
    "创业", "科研", "竞赛", "实习"
  ]
}
```

#### 2.5 获取专业列表
**接口地址**：`GET /profile/majors`

**响应示例**：
```json
{
  "majors": [
    "计算机科学与技术",
    "软件工程",
    "人工智能",
    "数据科学与大数据技术",
    "网络工程",
    "信息安全",
    "物联网工程",
    "数字媒体技术",
    "智能科学与技术",
    "空间信息与数字技术"
  ]
}
```

#### 2.6 获取年级列表
**接口地址**：`GET /profile/grades`

**响应示例**：
```json
{
  "grades": ["2020", "2021", "2022", "2023", "2024"]
}
```

### 3. 课程管理模块

#### 3.1 获取课程列表
**接口地址**：`GET /courses`

**请求头**：
```
Authorization: Bearer <token>
```

**响应示例**：
```json
{
  "courses": [
    {
      "id": 1,
      "name": "高等数学A",
      "type": "required",
      "credits": 4,
      "semester": "2023-1",
      "score": 85,
      "status": "completed",
      "teacher": "张教授",
      "description": "微积分、线性代数基础"
    }
  ],
  "coursesBySemester": {
    "2023-1": [...],
    "2023-2": [...]
  },
  "summary": {
    "totalCredits": 20,
    "completedCredits": 15,
    "requiredCredits": 16,
    "electiveCredits": 4,
    "requiredCourses": [...],
    "electiveCourses": [...]
  }
}
```

#### 3.2 按学期获取课程
**接口地址**：`GET /courses/semester/:semester`

**路径参数**：
- `semester`: 学期标识，如 "2023-1"

**响应示例**：
```json
{
  "semester": "2023-1",
  "courses": [...]
}
```

#### 3.3 按类型获取课程
**接口地址**：`GET /courses/type/:type`

**路径参数**：
- `type`: 课程类型，如 "required" 或 "elective"

**响应示例**：
```json
{
  "type": "required",
  "courses": [...]
}
```

#### 3.4 获取课程详情
**接口地址**：`GET /courses/:id`

**路径参数**：
- `id`: 课程ID

**响应示例**：
```json
{
  "course": {
    "id": 1,
    "name": "高等数学A",
    "type": "required",
    "credits": 4,
    "semester": "2023-1",
    "score": 85,
    "status": "completed",
    "teacher": "张教授",
    "description": "微积分、线性代数基础"
  }
}
```

#### 3.5 获取学分统计
**接口地址**：`GET /courses/summary/credits`

**响应示例**：
```json
{
  "totalCredits": 20,
  "completedCredits": 15,
  "requiredCredits": 16,
  "electiveCredits": 4,
  "completionRate": 75
}
```

### 4. 成绩分析模块

#### 4.1 获取成绩列表
**接口地址**：`GET /scores`

**请求头**：
```
Authorization: Bearer <token>
```

**响应示例**：
```json
{
  "scores": [
    {
      "id": 1,
      "courseId": 1,
      "courseName": "高等数学A",
      "semester": "2023-1",
      "score": 85,
      "credit": 4,
      "type": "required",
      "teacher": "张教授",
      "examDate": "2023-12-20",
      "status": "completed"
    }
  ],
  "scoresBySemester": {
    "2023-1": [...],
    "2023-2": [...]
  },
  "summary": {
    "totalCourses": 6,
    "completedCourses": 4,
    "averageScore": 90,
    "weakSubjects": [...],
    "strongSubjects": [...]
  }
}
```

#### 4.2 按学期获取成绩
**接口地址**：`GET /scores/semester/:semester`

**路径参数**：
- `semester`: 学期标识

**响应示例**：
```json
{
  "semester": "2023-1",
  "scores": [...],
  "summary": {
    "totalCourses": 3,
    "completedCourses": 3,
    "averageScore": 88
  }
}
```

#### 4.3 获取成绩趋势
**接口地址**：`GET /scores/trend`

**响应示例**：
```json
{
  "trends": [
    {
      "semester": "2023-1",
      "averageScore": 85,
      "courseCount": 3
    },
    {
      "semester": "2023-2",
      "averageScore": 88,
      "courseCount": 3
    }
  ]
}
```

#### 4.4 获取弱科分析
**接口地址**：`GET /scores/weak-subjects`

**响应示例**：
```json
{
  "weakSubjects": [
    {
      "id": 1,
      "courseName": "高等数学A",
      "score": 75,
      "semester": "2023-1"
    }
  ],
  "count": 1,
  "averageWeakScore": 75
}
```

#### 4.5 获取优势科目分析
**接口地址**：`GET /scores/strong-subjects`

**响应示例**：
```json
{
  "strongSubjects": [
    {
      "id": 2,
      "courseName": "程序设计基础",
      "score": 95,
      "semester": "2023-1"
    }
  ],
  "count": 1,
  "averageStrongScore": 95
}
```

#### 4.6 获取成绩分布
**接口地址**：`GET /scores/distribution`

**响应示例**：
```json
{
  "distribution": {
    "90-100": 2,
    "80-89": 1,
    "70-79": 1,
    "60-69": 0,
    "0-59": 0
  },
  "totalCourses": 4
}
```

### 5. 智能推荐模块

#### 5.1 获取推荐列表
**接口地址**：`GET /recommendations`

**查询参数**：
- `type`: 推荐类型（可选）
- `page`: 页码（默认1）
- `limit`: 每页数量（默认10）

**响应示例**：
```json
{
  "resources": [
    {
      "id": 1,
      "type": "required",
      "title": "高等数学A",
      "description": "微积分、线性代数基础，计算机专业必修课程",
      "reason": "根据你的专业要求，这是计算机专业的核心基础课程",
      "objectives": "掌握微积分和线性代数的基本概念和计算方法",
      "duration": "16周",
      "difficulty": "初级",
      "tags": ["数学", "基础", "必修"],
      "image": "https://via.placeholder.com/300x200/4CAF50/FFFFFF?text=高等数学",
      "rating": 4.5,
      "students": 120,
      "credits": 4,
      "teacher": "张教授",
      "semester": "2024-1"
    }
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 3,
    "totalItems": 25,
    "itemsPerPage": 10
  }
}
```

#### 5.2 按类型获取推荐
**接口地址**：`GET /recommendations/type/:type`

**路径参数**：
- `type`: 推荐类型（required/weak/advanced/interest）

**查询参数**：
- `page`: 页码（默认1）
- `limit`: 每页数量（默认10）

**响应示例**：
```json
{
  "type": "required",
  "resources": [...],
  "pagination": {...}
}
```

#### 5.3 获取推荐详情
**接口地址**：`GET /recommendations/:id`

**路径参数**：
- `id`: 推荐资源ID

**响应示例**：
```json
{
  "resource": {
    "id": 1,
    "type": "required",
    "title": "高等数学A",
    "description": "微积分、线性代数基础，计算机专业必修课程",
    "reason": "根据你的专业要求，这是计算机专业的核心基础课程",
    "objectives": "掌握微积分和线性代数的基本概念和计算方法",
    "duration": "16周",
    "difficulty": "初级",
    "tags": ["数学", "基础", "必修"],
    "image": "https://via.placeholder.com/300x200/4CAF50/FFFFFF?text=高等数学",
    "rating": 4.5,
    "students": 120,
    "credits": 4,
    "teacher": "张教授",
    "semester": "2024-1"
  }
}
```

#### 5.4 搜索推荐内容
**接口地址**：`GET /recommendations/search`

**查询参数**：
- `q`: 搜索关键词
- `type`: 推荐类型（可选）
- `difficulty`: 难度等级（可选）
- `tags`: 标签筛选（可选，逗号分隔）

**响应示例**：
```json
{
  "resources": [...],
  "total": 5
}
```

#### 5.5 获取推荐类型统计
**接口地址**：`GET /recommendations/stats/types`

**响应示例**：
```json
{
  "stats": {
    "required": 2,
    "weak": 3,
    "advanced": 3,
    "interest": 3
  }
}
```

### 6. 学习计划模块

#### 6.1 获取学习计划列表
**接口地址**：`GET /plan`

**请求头**：
```
Authorization: Bearer <token>
```

**响应示例**：
```json
{
  "plans": [
    {
      "id": 1,
      "userId": 1,
      "title": "机器学习学习计划",
      "description": "系统学习机器学习基础知识和实践技能",
      "type": "course",
      "resourceId": 6,
      "resourceTitle": "机器学习进阶",
      "startDate": "2024-01-15",
      "endDate": "2024-04-15",
      "status": "in_progress",
      "progress": 65,
      "milestones": [...],
      "dailyTasks": [...],
      "createdAt": "2024-01-10",
      "updatedAt": "2024-02-20"
    }
  ],
  "plansByStatus": {
    "not_started": [...],
    "in_progress": [...],
    "completed": [...],
    "paused": [...]
  },
  "total": 2
}
```

#### 6.2 获取学习计划详情
**接口地址**：`GET /plan/:id`

**路径参数**：
- `id`: 计划ID

**响应示例**：
```json
{
  "plan": {
    "id": 1,
    "userId": 1,
    "title": "机器学习学习计划",
    "description": "系统学习机器学习基础知识和实践技能",
    "type": "course",
    "resourceId": 6,
    "resourceTitle": "机器学习进阶",
    "startDate": "2024-01-15",
    "endDate": "2024-04-15",
    "status": "in_progress",
    "progress": 65,
    "milestones": [...],
    "dailyTasks": [...],
    "createdAt": "2024-01-10",
    "updatedAt": "2024-02-20"
  }
}
```

#### 6.3 创建学习计划
**接口地址**：`POST /plan`

**请求头**：
```
Authorization: Bearer <token>
```

**请求参数**：
```json
{
  "title": "string",        // 计划标题，必填
  "description": "string",  // 计划描述，可选
  "type": "string",         // 计划类型，必填
  "resourceId": "number",   // 关联资源ID，必填
  "resourceTitle": "string", // 资源标题，必填
  "startDate": "string",    // 开始日期，可选
  "endDate": "string"       // 结束日期，可选
}
```

**响应示例**：
```json
{
  "message": "学习计划创建成功",
  "plan": {
    "id": 3,
    "userId": 1,
    "title": "新学习计划",
    "description": "计划描述",
    "type": "course",
    "resourceId": 1,
    "resourceTitle": "资源标题",
    "startDate": "2024-01-01",
    "endDate": null,
    "status": "not_started",
    "progress": 0,
    "milestones": [],
    "dailyTasks": [],
    "createdAt": "2024-01-01",
    "updatedAt": "2024-01-01"
  }
}
```

#### 6.4 更新计划状态
**接口地址**：`PUT /plan/:id/status`

**路径参数**：
- `id`: 计划ID

**请求参数**：
```json
{
  "status": "string"        // 新状态，必填
}
```

**响应示例**：
```json
{
  "message": "状态更新成功",
  "plan": {...}
}
```

#### 6.5 更新学习进度
**接口地址**：`PUT /plan/:id/progress`

**路径参数**：
- `id`: 计划ID

**请求参数**：
```json
{
  "progress": "number"      // 进度值(0-100)，必填
}
```

**响应示例**：
```json
{
  "message": "进度更新成功",
  "plan": {...}
}
```

#### 6.6 完成任务
**接口地址**：`POST /plan/:id/tasks/:taskId/complete`

**路径参数**：
- `id`: 计划ID
- `taskId`: 任务ID

**响应示例**：
```json
{
  "message": "任务完成",
  "task": {...},
  "plan": {...}
}
```

#### 6.7 完成里程碑
**接口地址**：`POST /plan/:id/milestones/:milestoneId/complete`

**路径参数**：
- `id`: 计划ID
- `milestoneId`: 里程碑ID

**响应示例**：
```json
{
  "message": "里程碑完成",
  "milestone": {...},
  "plan": {...}
}
```

#### 6.8 删除学习计划
**接口地址**：`DELETE /plan/:id`

**路径参数**：
- `id`: 计划ID

**响应示例**：
```json
{
  "message": "学习计划删除成功"
}
```

#### 6.9 获取学习统计
**接口地址**：`GET /plan/stats/summary`

**响应示例**：
```json
{
  "summary": {
    "totalPlans": 2,
    "completedPlans": 0,
    "inProgressPlans": 2,
    "averageProgress": 32
  }
}
```

## 📊 数据模型

### 用户模型 (User)
```typescript
interface User {
  id: number;
  username: string;
  email: string;
  role: 'student' | 'teacher' | 'admin';
  profile: UserProfile;
}
```

### 用户画像模型 (UserProfile)
```typescript
interface UserProfile {
  major: string;
  grade: string;
  signature: string;
  interests: string[];
  careerGoal: string;
  avatar: string;
}
```

### 课程模型 (Course)
```typescript
interface Course {
  id: number;
  name: string;
  type: 'required' | 'elective';
  credits: number;
  semester: string;
  score: number | null;
  status: 'not_started' | 'in_progress' | 'completed';
  teacher: string;
  description: string;
}
```

### 成绩模型 (Score)
```typescript
interface Score {
  id: number;
  courseId: number;
  courseName: string;
  semester: string;
  score: number | null;
  credit: number;
  type: string;
  teacher: string;
  examDate: string | null;
  status: string;
}
```

### 推荐资源模型 (Recommendation)
```typescript
interface Recommendation {
  id: number;
  type: 'required' | 'weak' | 'advanced' | 'interest';
  title: string;
  description: string;
  reason: string;
  objectives: string;
  duration: string;
  difficulty: '初级' | '中级' | '高级';
  tags: string[];
  image: string;
  rating: number;
  students?: number;
  credits?: number;
  teacher?: string;
  semester?: string;
}
```

### 学习计划模型 (LearningPlan)
```typescript
interface LearningPlan {
  id: number;
  userId: number;
  title: string;
  description: string;
  type: string;
  resourceId: number;
  resourceTitle: string;
  startDate: string;
  endDate: string | null;
  status: 'not_started' | 'in_progress' | 'completed' | 'paused';
  progress: number;
  milestones: Milestone[];
  dailyTasks: DailyTask[];
  createdAt: string;
  updatedAt: string;
}
```

## ⚠️ 错误处理

### 错误响应格式
```json
{
  "error": "错误描述信息"
}
```

### 常见错误码
- `400` - 请求参数错误
- `401` - 未授权访问
- `404` - 资源不存在
- `500` - 服务器内部错误

### 错误处理示例
```javascript
try {
  const response = await api.get('/courses');
  return response.data;
} catch (error) {
  if (error.response?.status === 401) {
    // Token过期，跳转登录页
    router.push('/login');
  } else {
    // 显示错误信息
    showError(error.response?.data?.error || '请求失败');
  }
}
```

## 🔧 开发环境

### 环境变量
```bash
# 服务器配置
PORT=3000
NODE_ENV=development

# JWT配置
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=24h

# 跨域配置
CORS_ORIGIN=http://localhost:8080

# 限流配置
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=100
```

### 启动命令
```bash
# 开发模式
npm run dev

# 生产模式
npm start

# 测试
npm test
```

## 📝 更新日志

| 版本 | 日期 | 更新内容 |
|------|------|----------|
| v1.0.0 | 2024-01-01 | 初始版本，包含所有核心接口 |

---

**API文档维护**：开发团队  
**最后更新**：2024年1月1日 