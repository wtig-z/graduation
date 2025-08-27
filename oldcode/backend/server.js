const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
if (process.env.NODE_ENV === 'production') {
  app.use(helmet())
} else {
  // 开发环境使用基础安全配置
  app.use(helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false
  }))
}

// 添加响应时间日志中间件（仅开发环境）
if (process.env.NODE_ENV !== 'production') {
  app.use((req, res, next) => {
    const start = Date.now()
    res.on('finish', () => {
      const duration = Date.now() - start
      console.log(`${req.method} ${req.path} - ${res.statusCode} - ${duration}ms`)
    })
    next()
  })
}

app.use(cors());
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// 限流配置 - 仅在生产环境启用
if (process.env.NODE_ENV === 'production') {
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15分钟
    max: 100, // 限制每个IP 15分钟内最多100个请求
    message: '请求过于频繁，请稍后再试'
  });
  app.use('/api/', limiter);
}

// 前端用户API路由
app.use('/api/auth', require('./routes/auth'));
app.use('/api/profile', require('./routes/profile'));
app.use('/api/courses', require('./routes/courses'));
app.use('/api/scores', require('./routes/scores'));
app.use('/api/recommendations', require('./routes/recommendations'));
app.use('/api/plan', require('./routes/plan'));

// 后台管理API路由
app.use('/api/admin', require('./routes/admin'));
app.use('/api/admin/users', require('./routes/admin-users'));
app.use('/api/admin/courses', require('./routes/admin-courses'));
app.use('/api/admin/recommendations', require('./routes/admin-recommendations'));
app.use('/api/admin/plans', require('./routes/admin-plans'));
app.use('/api/admin/reports', require('./routes/admin-reports'));

// 健康检查
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// 404处理
app.use('*', (req, res) => {
  res.status(404).json({ error: '接口不存在' });
});

// 错误处理中间件
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: '服务器内部错误' });
});

app.listen(PORT, () => {
  console.log(`服务器运行在端口 ${PORT}`);
});

module.exports = app; 