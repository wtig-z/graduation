const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Joi = require('joi');
const router = express.Router();

// 模拟管理员数据库
const adminUsers = [
  {
    id: 1,
    username: 'superadmin',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
    email: 'admin@smart-campus.com',
    roles: ['super_admin'],
    status: 'active',
    lastLogin: '2024-01-20T10:00:00Z',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-20T10:00:00Z'
  },
  {
    id: 2,
    username: 'admin',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
    email: 'admin2@smart-campus.com',
    roles: ['admin'],
    status: 'active',
    lastLogin: '2024-01-19T15:30:00Z',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-19T15:30:00Z'
  }
];

// 模拟角色数据库
const roles = [
  {
    id: 1,
    name: 'super_admin',
    displayName: '超级管理员',
    permissions: ['*'],
    remark: '拥有所有权限',
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 2,
    name: 'admin',
    displayName: '系统管理员',
    permissions: [
      'user:read', 'user:write', 'user:delete',
      'course:read', 'course:write', 'course:delete',
      'recommendation:read', 'recommendation:write', 'recommendation:delete',
      'plan:read', 'plan:write', 'plan:delete',
      'report:read', 'log:read'
    ],
    remark: '管理大部分基础数据',
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 3,
    name: 'content_manager',
    displayName: '内容编辑',
    permissions: [
      'course:read', 'course:write',
      'recommendation:read', 'recommendation:write',
      'plan:read', 'plan:write'
    ],
    remark: '管理推荐资源、课程、标签',
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 4,
    name: 'analyst',
    displayName: '数据分析员',
    permissions: ['report:read', 'log:read'],
    remark: '只读报表、导出',
    createdAt: '2024-01-01T00:00:00Z'
  }
];

// 模拟操作日志
const operationLogs = [
  {
    id: 1,
    adminId: 1,
    adminUsername: 'superadmin',
    module: 'user',
    action: 'create',
    targetId: 100,
    content: { username: 'student001', email: 'student001@university.edu.cn' },
    ip: '192.168.1.100',
    createdAt: '2024-01-20T10:00:00Z'
  }
];

// 权限验证中间件
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: '未提供token' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    const admin = adminUsers.find(u => u.id === decoded.adminId);
    
    if (!admin || admin.status !== 'active') {
      return res.status(401).json({ error: '管理员不存在或已被禁用' });
    }

    req.admin = admin;
    next();
  } catch (error) {
    res.status(401).json({ error: 'token无效' });
  }
};

// 权限检查中间件
const checkPermission = (permission) => {
  return (req, res, next) => {
    const admin = req.admin;
    
    if (admin.roles.includes('super_admin')) {
      return next();
    }
    
    const hasPermission = admin.roles.some(role => {
      const roleData = roles.find(r => r.name === role);
      return roleData && roleData.permissions.includes(permission);
    });
    
    if (!hasPermission) {
      return res.status(403).json({ error: '权限不足' });
    }
    
    next();
  };
};

// 记录操作日志
const logOperation = (admin, module, action, targetId, content, ip) => {
  const log = {
    id: operationLogs.length + 1,
    adminId: admin.id,
    adminUsername: admin.username,
    module,
    action,
    targetId,
    content,
    ip: ip || 'unknown',
    createdAt: new Date().toISOString()
  };
  operationLogs.push(log);
};

// 登录验证schema
const loginSchema = Joi.object({
  username: Joi.string().required(),
  password: Joi.string().required()
});

// 管理员登录
router.post('/auth/login', async (req, res) => {
  try {
    const { error, value } = loginSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const { username, password } = value;
    const admin = adminUsers.find(u => u.username === username);

    if (!admin || admin.status !== 'active') {
      return res.status(401).json({ error: '用户名或密码错误' });
    }

    const isValidPassword = await bcrypt.compare(password, admin.password);
    if (!isValidPassword) {
      return res.status(401).json({ error: '用户名或密码错误' });
    }

    // 更新最后登录时间
    admin.lastLogin = new Date().toISOString();
    admin.updatedAt = new Date().toISOString();

    const token = jwt.sign(
      { adminId: admin.id, username: admin.username, roles: admin.roles },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );

    // 记录登录日志
    logOperation(admin, 'auth', 'login', null, { ip: req.ip }, req.ip);

    res.json({
      token,
      admin: {
        id: admin.id,
        username: admin.username,
        email: admin.email,
        roles: admin.roles,
        lastLogin: admin.lastLogin
      }
    });
  } catch (error) {
    console.error('管理员登录错误:', error);
    res.status(500).json({ error: '登录失败' });
  }
});

// 管理员登出
router.post('/auth/logout', authMiddleware, (req, res) => {
  logOperation(req.admin, 'auth', 'logout', null, {}, req.ip);
  res.json({ message: '登出成功' });
});

// 获取管理员信息
router.get('/auth/profile', authMiddleware, (req, res) => {
  const admin = req.admin;
  const roleData = roles.filter(role => admin.roles.includes(role.name));
  
  res.json({
    admin: {
      id: admin.id,
      username: admin.username,
      email: admin.email,
      roles: admin.roles,
      roleDetails: roleData,
      lastLogin: admin.lastLogin,
      createdAt: admin.createdAt
    }
  });
});

// 获取角色列表
router.get('/roles', authMiddleware, checkPermission('role:read'), (req, res) => {
  res.json({
    roles: roles.map(role => ({
      id: role.id,
      name: role.name,
      displayName: role.displayName,
      permissions: role.permissions,
      remark: role.remark,
      createdAt: role.createdAt
    }))
  });
});

// 获取管理员列表
router.get('/admins', authMiddleware, checkPermission('admin:read'), (req, res) => {
  const { page = 1, limit = 20, status, role } = req.query;
  
  let filteredAdmins = adminUsers;
  
  if (status) {
    filteredAdmins = filteredAdmins.filter(admin => admin.status === status);
  }
  
  if (role) {
    filteredAdmins = filteredAdmins.filter(admin => admin.roles.includes(role));
  }
  
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + parseInt(limit);
  const paginatedAdmins = filteredAdmins.slice(startIndex, endIndex);
  
  res.json({
    total: filteredAdmins.length,
    page: parseInt(page),
    limit: parseInt(limit),
    admins: paginatedAdmins.map(admin => ({
      id: admin.id,
      username: admin.username,
      email: admin.email,
      roles: admin.roles,
      status: admin.status,
      lastLogin: admin.lastLogin,
      createdAt: admin.createdAt
    }))
  });
});

// 创建管理员
router.post('/admins', authMiddleware, checkPermission('admin:write'), async (req, res) => {
  try {
    const { username, password, email, roles: adminRoles } = req.body;
    
    if (!username || !password || !email || !adminRoles) {
      return res.status(400).json({ error: '缺少必要参数' });
    }
    
    if (adminUsers.find(u => u.username === username)) {
      return res.status(400).json({ error: '用户名已存在' });
    }
    
    if (adminUsers.find(u => u.email === email)) {
      return res.status(400).json({ error: '邮箱已被注册' });
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const newAdmin = {
      id: adminUsers.length + 1,
      username,
      password: hashedPassword,
      email,
      roles: adminRoles,
      status: 'active',
      lastLogin: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    adminUsers.push(newAdmin);
    
    logOperation(req.admin, 'admin', 'create', newAdmin.id, { username, email, roles: adminRoles }, req.ip);
    
    res.status(201).json({
      message: '管理员创建成功',
      admin: {
        id: newAdmin.id,
        username: newAdmin.username,
        email: newAdmin.email,
        roles: newAdmin.roles,
        status: newAdmin.status,
        createdAt: newAdmin.createdAt
      }
    });
  } catch (error) {
    console.error('创建管理员错误:', error);
    res.status(500).json({ error: '创建管理员失败' });
  }
});

// 更新管理员状态
router.put('/admins/:id/status', authMiddleware, checkPermission('admin:write'), (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    if (!['active', 'inactive'].includes(status)) {
      return res.status(400).json({ error: '状态值无效' });
    }
    
    const adminIndex = adminUsers.findIndex(u => u.id === parseInt(id));
    if (adminIndex === -1) {
      return res.status(404).json({ error: '管理员不存在' });
    }
    
    // 不能修改自己的状态
    if (parseInt(id) === req.admin.id) {
      return res.status(400).json({ error: '不能修改自己的状态' });
    }
    
    adminUsers[adminIndex].status = status;
    adminUsers[adminIndex].updatedAt = new Date().toISOString();
    
    logOperation(req.admin, 'admin', 'update_status', parseInt(id), { status }, req.ip);
    
    res.json({
      message: '状态更新成功',
      admin: {
        id: adminUsers[adminIndex].id,
        username: adminUsers[adminIndex].username,
        status: adminUsers[adminIndex].status
      }
    });
  } catch (error) {
    console.error('更新管理员状态错误:', error);
    res.status(500).json({ error: '更新状态失败' });
  }
});

// 获取系统概览数据
router.get('/dashboard/overview', authMiddleware, (req, res) => {
  // 模拟数据
  const overview = {
    today: {
      newUsers: 25,
      activeUsers: 1200,
      newPlans: 45,
      recommendationClicks: 890
    },
    thisWeek: {
      newUsers: 180,
      activeUsers: 8500,
      newPlans: 320,
      recommendationClicks: 6200
    },
    thisMonth: {
      newUsers: 750,
      activeUsers: 35000,
      newPlans: 1280,
      recommendationClicks: 25000
    },
    metrics: {
      averageCompletionRate: 78.5,
      weakSubjectRate: 23.2,
      apiCallCount: 125000,
      errorRate: 0.8
    }
  };
  
  res.json(overview);
});

// 获取实时监控数据
router.get('/dashboard/monitoring', authMiddleware, (req, res) => {
  // 模拟数据
  const monitoring = {
    apiMetrics: {
      qps: 45.2,
      responseTime: {
        p50: 120,
        p90: 350,
        p99: 800
      }
    },
    serviceHealth: {
      redis: 'healthy',
      database: 'healthy',
      api: 'healthy'
    },
    alerts: [
      {
        id: 1,
        type: 'warning',
        message: 'API响应时间超过阈值',
        timestamp: new Date().toISOString()
      }
    ]
  };
  
  res.json(monitoring);
});

// 获取操作日志
router.get('/logs', authMiddleware, checkPermission('log:read'), (req, res) => {
  const { page = 1, limit = 20, module, action, adminId, startDate, endDate } = req.query;
  
  let filteredLogs = operationLogs;
  
  if (module) {
    filteredLogs = filteredLogs.filter(log => log.module === module);
  }
  
  if (action) {
    filteredLogs = filteredLogs.filter(log => log.action === action);
  }
  
  if (adminId) {
    filteredLogs = filteredLogs.filter(log => log.adminId === parseInt(adminId));
  }
  
  if (startDate) {
    filteredLogs = filteredLogs.filter(log => log.createdAt >= startDate);
  }
  
  if (endDate) {
    filteredLogs = filteredLogs.filter(log => log.createdAt <= endDate);
  }
  
  // 按时间倒序排列
  filteredLogs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + parseInt(limit);
  const paginatedLogs = filteredLogs.slice(startIndex, endIndex);
  
  res.json({
    total: filteredLogs.length,
    page: parseInt(page),
    limit: parseInt(limit),
    logs: paginatedLogs
  });
});

// 获取日志统计
router.get('/logs/stats', authMiddleware, checkPermission('log:read'), (req, res) => {
  const { startDate, endDate } = req.query;
  
  let filteredLogs = operationLogs;
  
  if (startDate) {
    filteredLogs = filteredLogs.filter(log => log.createdAt >= startDate);
  }
  
  if (endDate) {
    filteredLogs = filteredLogs.filter(log => log.createdAt <= endDate);
  }
  
  // 按模块统计
  const moduleStats = {};
  filteredLogs.forEach(log => {
    moduleStats[log.module] = (moduleStats[log.module] || 0) + 1;
  });
  
  // 按操作类型统计
  const actionStats = {};
  filteredLogs.forEach(log => {
    actionStats[log.action] = (actionStats[log.action] || 0) + 1;
  });
  
  // 按管理员统计
  const adminStats = {};
  filteredLogs.forEach(log => {
    adminStats[log.adminUsername] = (adminStats[log.adminUsername] || 0) + 1;
  });
  
  res.json({
    total: filteredLogs.length,
    moduleStats,
    actionStats,
    adminStats
  });
});

module.exports = router; 