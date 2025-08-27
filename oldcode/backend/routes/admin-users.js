const express = require('express');
const router = express.Router();

// 模拟学生用户数据库
const students = [
  {
    id: 1,
    username: 'student001',
    email: 'student001@university.edu.cn',
    profile: {
      name: '张三',
      studentId: '2023001',
      major: '计算机科学与技术',
      grade: '2023',
      interests: ['人工智能', '大数据'],
      signature: '热爱编程，追求技术卓越',
      careerGoal: '软件工程师',
      avatar: 'https://via.placeholder.com/150'
    },
    status: 'active',
    lastActive: '2024-01-20T15:30:00Z',
    registrationDate: '2023-09-01T00:00:00Z',
    loginCount: 156,
    createdAt: '2023-09-01T00:00:00Z',
    updatedAt: '2024-01-20T15:30:00Z'
  },
  {
    id: 2,
    username: 'student002',
    email: 'student002@university.edu.cn',
    profile: {
      name: '李四',
      studentId: '2023002',
      major: '软件工程',
      grade: '2023',
      interests: ['前端开发', 'UI设计'],
      signature: '专注用户体验设计',
      careerGoal: 'UI/UX设计师',
      avatar: 'https://via.placeholder.com/150'
    },
    status: 'active',
    lastActive: '2024-01-20T14:20:00Z',
    registrationDate: '2023-09-01T00:00:00Z',
    loginCount: 89,
    createdAt: '2023-09-01T00:00:00Z',
    updatedAt: '2024-01-20T14:20:00Z'
  },
  {
    id: 3,
    username: 'student003',
    email: 'student003@university.edu.cn',
    profile: {
      name: '王五',
      studentId: '2023003',
      major: '人工智能',
      grade: '2023',
      interests: ['机器学习', '深度学习'],
      signature: '探索AI的无限可能',
      careerGoal: 'AI研究员',
      avatar: 'https://via.placeholder.com/150'
    },
    status: 'locked',
    lastActive: '2024-01-15T10:00:00Z',
    registrationDate: '2023-09-01T00:00:00Z',
    loginCount: 234,
    createdAt: '2023-09-01T00:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z'
  }
];

// 模拟学习画像数据
const learningProfiles = {
  1: {
    totalCourses: 8,
    completedCourses: 6,
    averageScore: 87.5,
    weakSubjects: ['高等数学'],
    strongSubjects: ['程序设计', '数据结构'],
    learningPlans: 3,
    completedPlans: 2,
    studyTime: '平均每天2.5小时',
    favoriteTopics: ['算法设计', '机器学习'],
    improvementAreas: ['数学基础', '英语能力']
  },
  2: {
    totalCourses: 6,
    completedCourses: 4,
    averageScore: 82.0,
    weakSubjects: ['数据结构'],
    strongSubjects: ['前端开发', 'UI设计'],
    learningPlans: 2,
    completedPlans: 1,
    studyTime: '平均每天1.8小时',
    favoriteTopics: ['前端框架', '设计模式'],
    improvementAreas: ['算法思维', '后端技术']
  },
  3: {
    totalCourses: 10,
    completedCourses: 8,
    averageScore: 91.2,
    weakSubjects: [],
    strongSubjects: ['机器学习', '深度学习', '数学'],
    learningPlans: 4,
    completedPlans: 3,
    studyTime: '平均每天3.2小时',
    favoriteTopics: ['神经网络', '计算机视觉'],
    improvementAreas: ['工程实践', '论文写作']
  }
};

// 模拟活跃日志
const activityLogs = {
  1: [
    {
      id: 1,
      action: 'login',
      description: '用户登录',
      timestamp: '2024-01-20T15:30:00Z',
      ip: '192.168.1.100'
    },
    {
      id: 2,
      action: 'course_view',
      description: '查看课程：机器学习',
      timestamp: '2024-01-20T15:35:00Z',
      ip: '192.168.1.100'
    },
    {
      id: 3,
      action: 'plan_create',
      description: '创建学习计划：深度学习进阶',
      timestamp: '2024-01-20T16:00:00Z',
      ip: '192.168.1.100'
    }
  ],
  2: [
    {
      id: 4,
      action: 'login',
      description: '用户登录',
      timestamp: '2024-01-20T14:20:00Z',
      ip: '192.168.1.101'
    },
    {
      id: 5,
      action: 'recommendation_click',
      description: '点击推荐：前端开发实战',
      timestamp: '2024-01-20T14:25:00Z',
      ip: '192.168.1.101'
    }
  ],
  3: [
    {
      id: 6,
      action: 'login',
      description: '用户登录',
      timestamp: '2024-01-15T10:00:00Z',
      ip: '192.168.1.102'
    }
  ]
};

// 获取学生用户列表
router.get('/', (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 20, 
      status, 
      major, 
      grade, 
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;
    
    let filteredStudents = [...students];
    
    // 状态筛选
    if (status) {
      filteredStudents = filteredStudents.filter(student => student.status === status);
    }
    
    // 专业筛选
    if (major) {
      filteredStudents = filteredStudents.filter(student => student.profile.major === major);
    }
    
    // 年级筛选
    if (grade) {
      filteredStudents = filteredStudents.filter(student => student.profile.grade === grade);
    }
    
    // 搜索筛选
    if (search) {
      const searchLower = search.toLowerCase();
      filteredStudents = filteredStudents.filter(student => 
        student.username.toLowerCase().includes(searchLower) ||
        student.profile.name.toLowerCase().includes(searchLower) ||
        student.profile.studentId.toLowerCase().includes(searchLower) ||
        student.email.toLowerCase().includes(searchLower)
      );
    }
    
    // 排序
    filteredStudents.sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case 'username':
          aValue = a.username;
          bValue = b.username;
          break;
        case 'registrationDate':
          aValue = new Date(a.registrationDate);
          bValue = new Date(b.registrationDate);
          break;
        case 'lastActive':
          aValue = new Date(a.lastActive);
          bValue = new Date(b.lastActive);
          break;
        case 'loginCount':
          aValue = a.loginCount;
          bValue = b.loginCount;
          break;
        default:
          aValue = new Date(a.createdAt);
          bValue = new Date(b.createdAt);
      }
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
    
    // 分页
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + parseInt(limit);
    const paginatedStudents = filteredStudents.slice(startIndex, endIndex);
    
    // 统计信息
    const stats = {
      total: filteredStudents.length,
      active: filteredStudents.filter(s => s.status === 'active').length,
      locked: filteredStudents.filter(s => s.status === 'locked').length,
      byMajor: {},
      byGrade: {}
    };
    
    filteredStudents.forEach(student => {
      const major = student.profile.major;
      const grade = student.profile.grade;
      
      stats.byMajor[major] = (stats.byMajor[major] || 0) + 1;
      stats.byGrade[grade] = (stats.byGrade[grade] || 0) + 1;
    });
    
    res.json({
      total: filteredStudents.length,
      page: parseInt(page),
      limit: parseInt(limit),
      stats,
      students: paginatedStudents.map(student => ({
        id: student.id,
        username: student.username,
        email: student.email,
        profile: {
          name: student.profile.name,
          studentId: student.profile.studentId,
          major: student.profile.major,
          grade: student.profile.grade,
          avatar: student.profile.avatar
        },
        status: student.status,
        lastActive: student.lastActive,
        registrationDate: student.registrationDate,
        loginCount: student.loginCount,
        createdAt: student.createdAt
      }))
    });
  } catch (error) {
    console.error('获取学生用户列表错误:', error);
    res.status(500).json({ error: '获取用户列表失败' });
  }
});

// 获取学生用户详情
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const student = students.find(s => s.id === parseInt(id));
    
    if (!student) {
      return res.status(404).json({ error: '用户不存在' });
    }
    
    const profile = learningProfiles[student.id] || {};
    const activities = activityLogs[student.id] || [];
    
    res.json({
      student: {
        ...student,
        learningProfile: profile,
        recentActivities: activities.slice(0, 10) // 最近10条活动
      }
    });
  } catch (error) {
    console.error('获取学生用户详情错误:', error);
    res.status(500).json({ error: '获取用户详情失败' });
  }
});

// 更新学生用户状态
router.put('/:id/status', (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    if (!['active', 'locked'].includes(status)) {
      return res.status(400).json({ error: '状态值无效' });
    }
    
    const studentIndex = students.findIndex(s => s.id === parseInt(id));
    if (studentIndex === -1) {
      return res.status(404).json({ error: '用户不存在' });
    }
    
    students[studentIndex].status = status;
    students[studentIndex].updatedAt = new Date().toISOString();
    
    res.json({
      message: '状态更新成功',
      student: {
        id: students[studentIndex].id,
        username: students[studentIndex].username,
        status: students[studentIndex].status
      }
    });
  } catch (error) {
    console.error('更新用户状态错误:', error);
    res.status(500).json({ error: '更新状态失败' });
  }
});

// 更新学生用户资料
router.put('/:id/profile', (req, res) => {
  try {
    const { id } = req.params;
    const { major, grade, interests, signature, careerGoal } = req.body;
    
    const studentIndex = students.findIndex(s => s.id === parseInt(id));
    if (studentIndex === -1) {
      return res.status(404).json({ error: '用户不存在' });
    }
    
    // 更新资料
    if (major) students[studentIndex].profile.major = major;
    if (grade) students[studentIndex].profile.grade = grade;
    if (interests) students[studentIndex].profile.interests = interests;
    if (signature) students[studentIndex].profile.signature = signature;
    if (careerGoal) students[studentIndex].profile.careerGoal = careerGoal;
    
    students[studentIndex].updatedAt = new Date().toISOString();
    
    res.json({
      message: '资料更新成功',
      profile: students[studentIndex].profile
    });
  } catch (error) {
    console.error('更新用户资料错误:', error);
    res.status(500).json({ error: '更新资料失败' });
  }
});

// 重置用户密码
router.post('/:id/reset-password', (req, res) => {
  try {
    const { id } = req.params;
    const student = students.find(s => s.id === parseInt(id));
    
    if (!student) {
      return res.status(404).json({ error: '用户不存在' });
    }
    
    // 这里应该生成新密码并发送邮件，暂时返回成功
    res.json({
      message: '密码重置成功，新密码已发送到用户邮箱',
      student: {
        id: student.id,
        username: student.username,
        email: student.email
      }
    });
  } catch (error) {
    console.error('重置密码错误:', error);
    res.status(500).json({ error: '重置密码失败' });
  }
});

// 获取专业列表
router.get('/majors/list', (req, res) => {
  try {
    const majors = [...new Set(students.map(s => s.profile.major))];
    res.json({ majors });
  } catch (error) {
    console.error('获取专业列表错误:', error);
    res.status(500).json({ error: '获取专业列表失败' });
  }
});

// 获取年级列表
router.get('/grades/list', (req, res) => {
  try {
    const grades = [...new Set(students.map(s => s.profile.grade))];
    res.json({ grades });
  } catch (error) {
    console.error('获取年级列表错误:', error);
    res.status(500).json({ error: '获取年级列表失败' });
  }
});

// 批量操作
router.post('/batch', (req, res) => {
  try {
    const { action, userIds, data } = req.body;
    
    if (!action || !userIds || !Array.isArray(userIds)) {
      return res.status(400).json({ error: '参数错误' });
    }
    
    let successCount = 0;
    let failedCount = 0;
    const results = [];
    
    userIds.forEach(userId => {
      const studentIndex = students.findIndex(s => s.id === parseInt(userId));
      
      if (studentIndex === -1) {
        failedCount++;
        results.push({ userId, success: false, error: '用户不存在' });
        return;
      }
      
      try {
        switch (action) {
          case 'lock':
            students[studentIndex].status = 'locked';
            students[studentIndex].updatedAt = new Date().toISOString();
            successCount++;
            results.push({ userId, success: true, action: 'locked' });
            break;
            
          case 'unlock':
            students[studentIndex].status = 'active';
            students[studentIndex].updatedAt = new Date().toISOString();
            successCount++;
            results.push({ userId, success: true, action: 'unlocked' });
            break;
            
          case 'update_profile':
            if (data) {
              Object.keys(data).forEach(key => {
                if (students[studentIndex].profile[key] !== undefined) {
                  students[studentIndex].profile[key] = data[key];
                }
              });
              students[studentIndex].updatedAt = new Date().toISOString();
              successCount++;
              results.push({ userId, success: true, action: 'profile_updated' });
            } else {
              failedCount++;
              results.push({ userId, success: false, error: '缺少更新数据' });
            }
            break;
            
          default:
            failedCount++;
            results.push({ userId, success: false, error: '不支持的操作' });
        }
      } catch (error) {
        failedCount++;
        results.push({ userId, success: false, error: error.message });
      }
    });
    
    res.json({
      message: `批量操作完成，成功: ${successCount}, 失败: ${failedCount}`,
      total: userIds.length,
      successCount,
      failedCount,
      results
    });
  } catch (error) {
    console.error('批量操作错误:', error);
    res.status(500).json({ error: '批量操作失败' });
  }
});

// 导出用户数据
router.get('/export/csv', (req, res) => {
  try {
    const { status, major, grade } = req.query;
    
    let filteredStudents = [...students];
    
    if (status) {
      filteredStudents = filteredStudents.filter(student => student.status === status);
    }
    if (major) {
      filteredStudents = filteredStudents.filter(student => student.profile.major === major);
    }
    if (grade) {
      filteredStudents = filteredStudents.filter(student => student.profile.grade === grade);
    }
    
    // 生成CSV数据
    const csvHeaders = [
      'ID', '用户名', '姓名', '学号', '邮箱', '专业', '年级', 
      '状态', '注册时间', '最后活跃', '登录次数'
    ];
    
    const csvData = filteredStudents.map(student => [
      student.id,
      student.username,
      student.profile.name,
      student.profile.studentId,
      student.email,
      student.profile.major,
      student.profile.grade,
      student.status,
      student.registrationDate,
      student.lastActive,
      student.loginCount
    ]);
    
    const csvContent = [csvHeaders, ...csvData]
      .map(row => row.map(field => `"${field}"`).join(','))
      .join('\n');
    
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="students_${new Date().toISOString().split('T')[0]}.csv"`);
    res.send(csvContent);
  } catch (error) {
    console.error('导出用户数据错误:', error);
    res.status(500).json({ error: '导出数据失败' });
  }
});

module.exports = router; 