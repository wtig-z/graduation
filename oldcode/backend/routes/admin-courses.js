const express = require('express');
const router = express.Router();

// 模拟课程数据库
const courses = [
  {
    id: 1,
    name: '高等数学A',
    type: 'required',
    credits: 4,
    semester: '2023-1',
    teacher: '张教授',
    description: '微积分、线性代数基础',
    status: 'online', // online, offline, draft
    category: '数学基础',
    difficulty: '初级',
    duration: '16周',
    maxStudents: 200,
    currentStudents: 180,
    tags: ['数学', '基础', '必修'],
    syllabus: [
      { week: 1, topic: '函数与极限', content: '函数概念、极限定义' },
      { week: 2, topic: '导数与微分', content: '导数概念、求导法则' },
      { week: 3, topic: '积分学', content: '不定积分、定积分' }
    ],
    prerequisites: [],
    objectives: '掌握微积分和线性代数的基本概念和计算方法',
    assessment: {
      homework: 30,
      midterm: 30,
      final: 40
    },
    createdAt: '2023-08-01T00:00:00Z',
    updatedAt: '2024-01-20T10:00:00Z',
    createdBy: 'admin',
    approvedBy: 'superadmin',
    approvedAt: '2023-08-15T00:00:00Z'
  },
  {
    id: 2,
    name: '程序设计基础',
    type: 'required',
    credits: 3,
    semester: '2023-1',
    teacher: '李教授',
    description: 'C语言程序设计基础',
    status: 'online',
    category: '编程基础',
    difficulty: '初级',
    duration: '16周',
    maxStudents: 150,
    currentStudents: 145,
    tags: ['编程', 'C语言', '必修'],
    syllabus: [
      { week: 1, topic: 'C语言概述', content: 'C语言特点、开发环境' },
      { week: 2, topic: '基本语法', content: '变量、数据类型、运算符' },
      { week: 3, topic: '控制结构', content: '条件语句、循环语句' }
    ],
    prerequisites: [],
    objectives: '掌握C语言语法，培养结构化编程思维',
    assessment: {
      homework: 25,
      project: 35,
      final: 40
    },
    createdAt: '2023-08-01T00:00:00Z',
    updatedAt: '2024-01-20T10:00:00Z',
    createdBy: 'admin',
    approvedBy: 'superadmin',
    approvedAt: '2023-08-15T00:00:00Z'
  },
  {
    id: 3,
    name: '数据结构',
    type: 'required',
    credits: 4,
    semester: '2023-2',
    teacher: '王教授',
    description: '数据结构与算法基础',
    status: 'online',
    category: '算法基础',
    difficulty: '中级',
    duration: '16周',
    maxStudents: 120,
    currentStudents: 110,
    tags: ['数据结构', '算法', '必修'],
    syllabus: [
      { week: 1, topic: '线性表', content: '顺序表、链表' },
      { week: 2, topic: '栈与队列', content: '栈、队列的实现' },
      { week: 3, topic: '树结构', content: '二叉树、树遍历' }
    ],
    prerequisites: ['程序设计基础'],
    objectives: '掌握基本数据结构，理解算法设计思想',
    assessment: {
      homework: 20,
      project: 40,
      final: 40
    },
    createdAt: '2023-08-01T00:00:00Z',
    updatedAt: '2024-01-20T10:00:00Z',
    createdBy: 'admin',
    approvedBy: 'superadmin',
    approvedAt: '2023-08-15T00:00:00Z'
  },
  {
    id: 4,
    name: '人工智能导论',
    type: 'elective',
    credits: 2,
    semester: '2023-2',
    teacher: '陈教授',
    description: '人工智能基础概念与应用',
    status: 'online',
    category: '人工智能',
    difficulty: '中级',
    duration: '8周',
    maxStudents: 80,
    currentStudents: 75,
    tags: ['AI', '导论', '选修'],
    syllabus: [
      { week: 1, topic: 'AI概述', content: 'AI定义、发展历史' },
      { week: 2, topic: '机器学习基础', content: '监督学习、无监督学习' },
      { week: 3, topic: '深度学习', content: '神经网络、深度学习框架' }
    ],
    prerequisites: ['高等数学A', '程序设计基础'],
    objectives: '了解AI基本概念，掌握机器学习基础',
    assessment: {
      homework: 30,
      project: 40,
      final: 30
    },
    createdAt: '2023-08-01T00:00:00Z',
    updatedAt: '2024-01-20T10:00:00Z',
    createdBy: 'content_manager',
    approvedBy: 'admin',
    approvedAt: '2023-08-20T00:00:00Z'
  },
  {
    id: 5,
    name: '机器学习',
    type: 'elective',
    credits: 3,
    semester: '2024-1',
    teacher: '刘教授',
    description: '机器学习算法与实践',
    status: 'draft',
    category: '人工智能',
    difficulty: '高级',
    duration: '16周',
    maxStudents: 60,
    currentStudents: 0,
    tags: ['机器学习', '算法', '选修'],
    syllabus: [
      { week: 1, topic: '机器学习概述', content: '机器学习类型、应用场景' },
      { week: 2, topic: '线性回归', content: '线性回归模型、损失函数' },
      { week: 3, topic: '逻辑回归', content: '分类问题、逻辑回归' }
    ],
    prerequisites: ['高等数学A', '数据结构', '人工智能导论'],
    objectives: '掌握机器学习核心算法，能够独立开发AI应用',
    assessment: {
      homework: 25,
      project: 45,
      final: 30
    },
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-20T10:00:00Z',
    createdBy: 'content_manager',
    approvedBy: null,
    approvedAt: null
  }
];

// 模拟知识点数据库
const knowledgePoints = [
  {
    id: 1,
    name: '微积分基础',
    category: '数学',
    description: '函数、极限、导数、积分的基本概念',
    level: 1,
    parentId: null,
    children: [2, 3, 4],
    courses: [1],
    createdAt: '2023-08-01T00:00:00Z'
  },
  {
    id: 2,
    name: '函数与极限',
    category: '数学',
    description: '函数概念、极限定义与性质',
    level: 2,
    parentId: 1,
    children: [],
    courses: [1],
    createdAt: '2023-08-01T00:00:00Z'
  },
  {
    id: 3,
    name: '导数与微分',
    category: '数学',
    description: '导数概念、求导法则、微分应用',
    level: 2,
    parentId: 1,
    children: [],
    courses: [1],
    createdAt: '2023-08-01T00:00:00Z'
  },
  {
    id: 4,
    name: '积分学',
    category: '数学',
    description: '不定积分、定积分、积分应用',
    level: 2,
    parentId: 1,
    children: [],
    courses: [1],
    createdAt: '2023-08-01T00:00:00Z'
  },
  {
    id: 5,
    name: '编程基础',
    category: '计算机',
    description: '编程语言基础、开发环境、基本语法',
    level: 1,
    parentId: null,
    children: [6, 7, 8],
    courses: [2],
    createdAt: '2023-08-01T00:00:00Z'
  },
  {
    id: 6,
    name: 'C语言语法',
    category: '计算机',
    description: 'C语言基本语法、数据类型、运算符',
    level: 2,
    parentId: 5,
    children: [],
    courses: [2],
    createdAt: '2023-08-01T00:00:00Z'
  },
  {
    id: 7,
    name: '控制结构',
    category: '计算机',
    description: '条件语句、循环语句、跳转语句',
    level: 2,
    parentId: 5,
    children: [],
    courses: [2],
    createdAt: '2023-08-01T00:00:00Z'
  },
  {
    id: 8,
    name: '函数与数组',
    category: '计算机',
    description: '函数定义、数组操作、指针基础',
    level: 2,
    parentId: 5,
    children: [],
    courses: [2],
    createdAt: '2023-08-01T00:00:00Z'
  }
];

// 获取课程列表
router.get('/', (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 20, 
      status, 
      type, 
      semester, 
      category,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;
    
    let filteredCourses = [...courses];
    
    // 状态筛选
    if (status) {
      filteredCourses = filteredCourses.filter(course => course.status === status);
    }
    
    // 类型筛选
    if (type) {
      filteredCourses = filteredCourses.filter(course => course.type === type);
    }
    
    // 学期筛选
    if (semester) {
      filteredCourses = filteredCourses.filter(course => course.semester === semester);
    }
    
    // 分类筛选
    if (category) {
      filteredCourses = filteredCourses.filter(course => course.category === category);
    }
    
    // 搜索筛选
    if (search) {
      const searchLower = search.toLowerCase();
      filteredCourses = filteredCourses.filter(course => 
        course.name.toLowerCase().includes(searchLower) ||
        course.description.toLowerCase().includes(searchLower) ||
        course.teacher.toLowerCase().includes(searchLower) ||
        course.tags.some(tag => tag.toLowerCase().includes(searchLower))
      );
    }
    
    // 排序
    filteredCourses.sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case 'name':
          aValue = a.name;
          bValue = b.name;
          break;
        case 'credits':
          aValue = a.credits;
          bValue = b.credits;
          break;
        case 'currentStudents':
          aValue = a.currentStudents;
          bValue = b.currentStudents;
          break;
        case 'updatedAt':
          aValue = new Date(a.updatedAt);
          bValue = new Date(b.updatedAt);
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
    const paginatedCourses = filteredCourses.slice(startIndex, endIndex);
    
    // 统计信息
    const stats = {
      total: filteredCourses.length,
      online: filteredCourses.filter(c => c.status === 'online').length,
      offline: filteredCourses.filter(c => c.status === 'offline').length,
      draft: filteredCourses.filter(c => c.status === 'draft').length,
      byType: {},
      byCategory: {},
      bySemester: {}
    };
    
    filteredCourses.forEach(course => {
      const type = course.type;
      const category = course.category;
      const semester = course.semester;
      
      stats.byType[type] = (stats.byType[type] || 0) + 1;
      stats.byCategory[category] = (stats.byCategory[category] || 0) + 1;
      stats.bySemester[semester] = (stats.bySemester[semester] || 0) + 1;
    });
    
    res.json({
      total: filteredCourses.length,
      page: parseInt(page),
      limit: parseInt(limit),
      stats,
      courses: paginatedCourses.map(course => ({
        id: course.id,
        name: course.name,
        type: course.type,
        credits: course.credits,
        semester: course.semester,
        teacher: course.teacher,
        description: course.description,
        status: course.status,
        category: course.category,
        difficulty: course.difficulty,
        duration: course.duration,
        maxStudents: course.maxStudents,
        currentStudents: course.currentStudents,
        tags: course.tags,
        createdAt: course.createdAt,
        updatedAt: course.updatedAt,
        createdBy: course.createdBy,
        approvedBy: course.approvedBy,
        approvedAt: course.approvedAt
      }))
    });
  } catch (error) {
    console.error('获取课程列表错误:', error);
    res.status(500).json({ error: '获取课程列表失败' });
  }
});

// 获取课程详情
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const course = courses.find(c => c.id === parseInt(id));
    
    if (!course) {
      return res.status(404).json({ error: '课程不存在' });
    }
    
    // 获取相关知识点
    const relatedKnowledgePoints = knowledgePoints.filter(kp => 
      kp.courses.includes(parseInt(id))
    );
    
    res.json({
      course: {
        ...course,
        knowledgePoints: relatedKnowledgePoints
      }
    });
  } catch (error) {
    console.error('获取课程详情错误:', error);
    res.status(500).json({ error: '获取课程详情失败' });
  }
});

// 创建课程
router.post('/', (req, res) => {
  try {
    const {
      name, type, credits, semester, teacher, description, category,
      difficulty, duration, maxStudents, tags, syllabus, prerequisites,
      objectives, assessment
    } = req.body;
    
    if (!name || !type || !credits || !semester || !teacher) {
      return res.status(400).json({ error: '缺少必要参数' });
    }
    
    // 检查课程名是否已存在
    if (courses.find(c => c.name === name)) {
      return res.status(400).json({ error: '课程名已存在' });
    }
    
    const newCourse = {
      id: courses.length + 1,
      name,
      type,
      credits: parseInt(credits),
      semester,
      teacher,
      description: description || '',
      status: 'draft',
      category: category || '未分类',
      difficulty: difficulty || '初级',
      duration: duration || '16周',
      maxStudents: parseInt(maxStudents) || 100,
      currentStudents: 0,
      tags: tags || [],
      syllabus: syllabus || [],
      prerequisites: prerequisites || [],
      objectives: objectives || '',
      assessment: assessment || { homework: 30, midterm: 30, final: 40 },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'admin', // 这里应该从token中获取
      approvedBy: null,
      approvedAt: null
    };
    
    courses.push(newCourse);
    
    res.status(201).json({
      message: '课程创建成功',
      course: newCourse
    });
  } catch (error) {
    console.error('创建课程错误:', error);
    res.status(500).json({ error: '创建课程失败' });
  }
});

// 更新课程信息
router.put('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    const courseIndex = courses.findIndex(c => c.id === parseInt(id));
    if (courseIndex === -1) {
      return res.status(404).json({ error: '课程不存在' });
    }
    
    // 更新课程信息
    Object.keys(updateData).forEach(key => {
      if (key !== 'id' && key !== 'createdAt' && key !== 'createdBy') {
        courses[courseIndex][key] = updateData[key];
      }
    });
    
    courses[courseIndex].updatedAt = new Date().toISOString();
    
    res.json({
      message: '课程更新成功',
      course: courses[courseIndex]
    });
  } catch (error) {
    console.error('更新课程错误:', error);
    res.status(500).json({ error: '更新课程失败' });
  }
});

// 更新课程状态
router.put('/:id/status', (req, res) => {
  try {
    const { id } = req.params;
    const { status, remark } = req.body;
    
    if (!['online', 'offline', 'draft'].includes(status)) {
      return res.status(400).json({ error: '状态值无效' });
    }
    
    const courseIndex = courses.findIndex(c => c.id === parseInt(id));
    if (courseIndex === -1) {
      return res.status(404).json({ error: '课程不存在' });
    }
    
    courses[courseIndex].status = status;
    courses[courseIndex].updatedAt = new Date().toISOString();
    
    // 如果上线，记录审核信息
    if (status === 'online') {
      courses[courseIndex].approvedBy = 'admin'; // 这里应该从token中获取
      courses[courseIndex].approvedAt = new Date().toISOString();
    }
    
    res.json({
      message: '状态更新成功',
      course: {
        id: courses[courseIndex].id,
        name: courses[courseIndex].name,
        status: courses[courseIndex].status,
        approvedBy: courses[courseIndex].approvedBy,
        approvedAt: courses[courseIndex].approvedAt
      }
    });
  } catch (error) {
    console.error('更新课程状态错误:', error);
    res.status(500).json({ error: '更新状态失败' });
  }
});

// 删除课程
router.delete('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const courseIndex = courses.findIndex(c => c.id === parseInt(id));
    
    if (courseIndex === -1) {
      return res.status(404).json({ error: '课程不存在' });
    }
    
    // 检查是否有学生正在学习
    if (courses[courseIndex].currentStudents > 0) {
      return res.status(400).json({ error: '该课程有学生正在学习，无法删除' });
    }
    
    const deletedCourse = courses.splice(courseIndex, 1)[0];
    
    res.json({
      message: '课程删除成功',
      course: deletedCourse
    });
  } catch (error) {
    console.error('删除课程错误:', error);
    res.status(500).json({ error: '删除课程失败' });
  }
});

// 获取知识点列表
router.get('/knowledge-points/list', (req, res) => {
  try {
    const { category, level, parentId } = req.query;
    
    let filteredPoints = [...knowledgePoints];
    
    if (category) {
      filteredPoints = filteredPoints.filter(kp => kp.category === category);
    }
    
    if (level) {
      filteredPoints = filteredPoints.filter(kp => kp.level === parseInt(level));
    }
    
    if (parentId) {
      filteredPoints = filteredPoints.filter(kp => kp.parentId === parseInt(parentId));
    }
    
    res.json({
      knowledgePoints: filteredPoints
    });
  } catch (error) {
    console.error('获取知识点列表错误:', error);
    res.status(500).json({ error: '获取知识点列表失败' });
  }
});

// 获取知识点树结构
router.get('/knowledge-points/tree', (req, res) => {
  try {
    const buildTree = (parentId = null) => {
      return knowledgePoints
        .filter(kp => kp.parentId === parentId)
        .map(kp => ({
          ...kp,
          children: buildTree(kp.id)
        }));
    };
    
    const tree = buildTree();
    
    res.json({
      knowledgeTree: tree
    });
  } catch (error) {
    console.error('获取知识点树结构错误:', error);
    res.status(500).json({ error: '获取知识点树结构失败' });
  }
});

// 绑定课程与知识点
router.post('/:id/knowledge-points', (req, res) => {
  try {
    const { id } = req.params;
    const { knowledgePointIds } = req.body;
    
    if (!Array.isArray(knowledgePointIds)) {
      return res.status(400).json({ error: '知识点ID列表格式错误' });
    }
    
    const courseIndex = courses.findIndex(c => c.id === parseInt(id));
    if (courseIndex === -1) {
      return res.status(404).json({ error: '课程不存在' });
    }
    
    // 更新知识点的课程关联
    knowledgePoints.forEach(kp => {
      if (knowledgePointIds.includes(kp.id)) {
        if (!kp.courses.includes(parseInt(id))) {
          kp.courses.push(parseInt(id));
        }
      } else {
        kp.courses = kp.courses.filter(courseId => courseId !== parseInt(id));
      }
    });
    
    res.json({
      message: '知识点绑定成功',
      courseId: parseInt(id),
      knowledgePointIds
    });
  } catch (error) {
    console.error('绑定知识点错误:', error);
    res.status(500).json({ error: '绑定知识点失败' });
  }
});

// 获取课程统计
router.get('/stats/summary', (req, res) => {
  try {
    const stats = {
      total: courses.length,
      byStatus: {
        online: courses.filter(c => c.status === 'online').length,
        offline: courses.filter(c => c.status === 'offline').length,
        draft: courses.filter(c => c.status === 'draft').length
      },
      byType: {
        required: courses.filter(c => c.type === 'required').length,
        elective: courses.filter(c => c.type === 'elective').length
      },
      byCategory: {},
      totalStudents: courses.reduce((sum, c) => sum + c.currentStudents, 0),
      averageStudents: Math.round(courses.reduce((sum, c) => sum + c.currentStudents, 0) / courses.length)
    };
    
    courses.forEach(course => {
      const category = course.category;
      stats.byCategory[category] = (stats.byCategory[category] || 0) + 1;
    });
    
    res.json(stats);
  } catch (error) {
    console.error('获取课程统计错误:', error);
    res.status(500).json({ error: '获取课程统计失败' });
  }
});

// 导出课程数据
router.get('/export/csv', (req, res) => {
  try {
    const { status, type, semester } = req.query;
    
    let filteredCourses = [...courses];
    
    if (status) {
      filteredCourses = filteredCourses.filter(course => course.status === status);
    }
    if (type) {
      filteredCourses = filteredCourses.filter(course => course.type === type);
    }
    if (semester) {
      filteredCourses = filteredCourses.filter(course => course.semester === semester);
    }
    
    // 生成CSV数据
    const csvHeaders = [
      'ID', '课程名称', '类型', '学分', '学期', '教师', '状态', 
      '分类', '难度', '时长', '最大学生数', '当前学生数', '标签'
    ];
    
    const csvData = filteredCourses.map(course => [
      course.id,
      course.name,
      course.type,
      course.credits,
      course.semester,
      course.teacher,
      course.status,
      course.category,
      course.difficulty,
      course.duration,
      course.maxStudents,
      course.currentStudents,
      course.tags.join(';')
    ]);
    
    const csvContent = [csvHeaders, ...csvData]
      .map(row => row.map(field => `"${field}"`).join(','))
      .join('\n');
    
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="courses_${new Date().toISOString().split('T')[0]}.csv"`);
    res.send(csvContent);
  } catch (error) {
    console.error('导出课程数据错误:', error);
    res.status(500).json({ error: '导出数据失败' });
  }
});

module.exports = router; 