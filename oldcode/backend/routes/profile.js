const express = require('express');
const Joi = require('joi');
const router = express.Router();

// 模拟用户数据库
const users = [
  {
    id: 1,
    username: 'student001',
    email: 'student001@university.edu.cn',
    role: 'student',
    profile: {
      major: '计算机科学与技术',
      grade: '2023',
      interests: ['人工智能', '大数据'],
      signature: '热爱编程，追求技术卓越',
      careerGoal: '软件工程师',
      avatar: 'https://via.placeholder.com/150'
    }
  }
];

// 更新资料验证schema
const updateProfileSchema = Joi.object({
  major: Joi.string().optional(),
  grade: Joi.string().optional(),
  interests: Joi.array().items(Joi.string()).optional(),
  signature: Joi.string().max(200).optional(),
  careerGoal: Joi.string().optional(),
  avatar: Joi.string().uri().optional()
});

// 获取用户资料
router.get('/', (req, res) => {
  try {
    // 这里应该从token中获取用户ID，暂时使用模拟数据
    const userId = 1;
    const user = users.find(u => u.id === userId);
    
    if (!user) {
      return res.status(404).json({ error: '用户不存在' });
    }

    res.json({
      profile: user.profile
    });
  } catch (error) {
    console.error('获取资料错误:', error);
    res.status(500).json({ error: '获取资料失败' });
  }
});

// 更新用户资料
router.put('/', (req, res) => {
  try {
    const { error, value } = updateProfileSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    // 这里应该从token中获取用户ID，暂时使用模拟数据
    const userId = 1;
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex === -1) {
      return res.status(404).json({ error: '用户不存在' });
    }

    // 更新资料
    users[userIndex].profile = {
      ...users[userIndex].profile,
      ...value
    };

    res.json({
      message: '资料更新成功',
      profile: users[userIndex].profile
    });
  } catch (error) {
    console.error('更新资料错误:', error);
    res.status(500).json({ error: '更新资料失败' });
  }
});

// 上传头像
router.post('/avatar', (req, res) => {
  try {
    // 这里应该处理文件上传，暂时返回模拟URL
    const avatarUrl = 'https://via.placeholder.com/150';
    
    // 更新用户头像
    const userId = 1;
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex !== -1) {
      users[userIndex].profile.avatar = avatarUrl;
    }

    res.json({
      message: '头像上传成功',
      avatar: avatarUrl
    });
  } catch (error) {
    console.error('上传头像错误:', error);
    res.status(500).json({ error: '上传头像失败' });
  }
});

// 获取兴趣标签列表
router.get('/interests', (req, res) => {
  try {
    // 模拟兴趣标签库
    const interestTags = [
      '人工智能', '大数据', '机器学习', '深度学习',
      '计算机视觉', '自然语言处理', '区块链', '云计算',
      '物联网', '网络安全', '软件工程', '算法设计',
      '数据库', '操作系统', '网络编程', '移动开发',
      '前端开发', '后端开发', '全栈开发', 'DevOps',
      '创业', '科研', '竞赛', '实习'
    ];

    res.json({
      interests: interestTags
    });
  } catch (error) {
    console.error('获取兴趣标签错误:', error);
    res.status(500).json({ error: '获取兴趣标签失败' });
  }
});

// 获取专业列表
router.get('/majors', (req, res) => {
  try {
    // 模拟专业列表
    const majors = [
      '计算机科学与技术',
      '软件工程',
      '人工智能',
      '数据科学与大数据技术',
      '网络工程',
      '信息安全',
      '物联网工程',
      '数字媒体技术',
      '智能科学与技术',
      '空间信息与数字技术'
    ];

    res.json({
      majors
    });
  } catch (error) {
    console.error('获取专业列表错误:', error);
    res.status(500).json({ error: '获取专业列表失败' });
  }
});

// 获取年级列表
router.get('/grades', (req, res) => {
  try {
    // 模拟年级列表
    const grades = ['2020', '2021', '2022', '2023', '2024'];

    res.json({
      grades
    });
  } catch (error) {
    console.error('获取年级列表错误:', error);
    res.status(500).json({ error: '获取年级列表失败' });
  }
});

module.exports = router; 