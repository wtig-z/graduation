const express = require('express');
const router = express.Router();

// 模拟学习计划数据库
const plans = [
  {
    id: 1,
    title: '前端开发入门计划',
    description: '适合初学者的前端开发学习计划',
    duration: '30天',
    difficulty: '初级',
    category: '前端开发',
    status: 'active',
    tags: ['前端', 'HTML', 'CSS', 'JavaScript'],
    objectives: [
      '掌握HTML基础语法',
      '学会CSS样式设计',
      '理解JavaScript编程基础',
      '能够制作简单的网页'
    ],
    modules: [
      {
        id: 1,
        title: 'HTML基础',
        duration: '5天',
        content: 'HTML标签、语义化、表单等基础知识'
      },
      {
        id: 2,
        title: 'CSS样式',
        duration: '10天',
        content: 'CSS选择器、布局、响应式设计'
      },
      {
        id: 3,
        title: 'JavaScript基础',
        duration: '15天',
        content: '变量、函数、DOM操作、事件处理'
      }
    ],
    prerequisites: [],
    targetAudience: '编程初学者',
    estimatedHours: 60,
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-20T15:00:00Z',
    createdBy: 'admin',
    enrolledCount: 1250,
    completionRate: 78.5
  },
  {
    id: 2,
    title: 'Vue.js 进阶计划',
    description: '深入学习 Vue.js 框架的高级特性',
    duration: '45天',
    difficulty: '中级',
    category: '前端框架',
    status: 'active',
    tags: ['Vue.js', '前端框架', '组件化'],
    objectives: [
      '掌握Vue.js核心概念',
      '学会组件化开发',
      '理解Vue Router和Vuex',
      '能够开发复杂的前端应用'
    ],
    modules: [
      {
        id: 4,
        title: 'Vue.js基础',
        duration: '10天',
        content: 'Vue实例、模板语法、计算属性、侦听器'
      },
      {
        id: 5,
        title: '组件化开发',
        duration: '15天',
        content: '组件注册、组件通信、生命周期'
      },
      {
        id: 6,
        title: 'Vue Router',
        duration: '10天',
        content: '路由配置、导航守卫、动态路由'
      },
      {
        id: 7,
        title: 'Vuex状态管理',
        duration: '10天',
        content: 'State、Getters、Mutations、Actions'
      }
    ],
    prerequisites: ['前端开发入门计划'],
    targetAudience: '有前端基础的开发者',
    estimatedHours: 90,
    createdAt: '2024-01-14T14:20:00Z',
    updatedAt: '2024-01-19T10:30:00Z',
    createdBy: 'content_manager',
    enrolledCount: 890,
    completionRate: 65.2
  },
  {
    id: 3,
    title: '机器学习入门计划',
    description: '从零开始学习机器学习基础知识',
    duration: '60天',
    difficulty: '中级',
    category: '人工智能',
    status: 'active',
    tags: ['机器学习', 'Python', '算法'],
    objectives: [
      '理解机器学习基本概念',
      '掌握常用机器学习算法',
      '学会使用Python进行数据分析',
      '能够完成简单的机器学习项目'
    ],
    modules: [
      {
        id: 8,
        title: 'Python基础',
        duration: '10天',
        content: 'Python语法、数据结构、函数编程'
      },
      {
        id: 9,
        title: '数据分析基础',
        duration: '15天',
        content: 'NumPy、Pandas、Matplotlib'
      },
      {
        id: 10,
        title: '机器学习算法',
        duration: '25天',
        content: '监督学习、无监督学习、模型评估'
      },
      {
        id: 11,
        title: '实战项目',
        duration: '10天',
        content: '完成一个完整的机器学习项目'
      }
    ],
    prerequisites: ['高等数学A', '程序设计基础'],
    targetAudience: '理工科学生或开发者',
    estimatedHours: 120,
    createdAt: '2024-01-13T09:15:00Z',
    updatedAt: '2024-01-18T16:45:00Z',
    createdBy: 'admin',
    enrolledCount: 650,
    completionRate: 45.8
  }
];

// 获取学习计划列表
router.get('/', (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 20, 
      status, 
      difficulty, 
      category,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;
    
    let filteredPlans = [...plans];
    
    // 状态筛选
    if (status) {
      filteredPlans = filteredPlans.filter(plan => plan.status === status);
    }
    
    // 难度筛选
    if (difficulty) {
      filteredPlans = filteredPlans.filter(plan => plan.difficulty === difficulty);
    }
    
    // 分类筛选
    if (category) {
      filteredPlans = filteredPlans.filter(plan => plan.category === category);
    }
    
    // 搜索筛选
    if (search) {
      const searchLower = search.toLowerCase();
      filteredPlans = filteredPlans.filter(plan => 
        plan.title.toLowerCase().includes(searchLower) ||
        plan.description.toLowerCase().includes(searchLower) ||
        plan.tags.some(tag => tag.toLowerCase().includes(searchLower))
      );
    }
    
    // 排序
    filteredPlans.sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case 'title':
          aValue = a.title;
          bValue = b.title;
          break;
        case 'enrolledCount':
          aValue = a.enrolledCount;
          bValue = b.enrolledCount;
          break;
        case 'completionRate':
          aValue = a.completionRate;
          bValue = b.completionRate;
          break;
        case 'estimatedHours':
          aValue = a.estimatedHours;
          bValue = b.estimatedHours;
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
    const paginatedPlans = filteredPlans.slice(startIndex, endIndex);
    
    res.json({
      total: filteredPlans.length,
      page: parseInt(page),
      limit: parseInt(limit),
      plans: paginatedPlans
    });
  } catch (error) {
    console.error('获取学习计划列表错误:', error);
    res.status(500).json({ error: '获取学习计划列表失败' });
  }
});

// 获取学习计划详情
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const plan = plans.find(p => p.id === parseInt(id));
    
    if (!plan) {
      return res.status(404).json({ error: '学习计划不存在' });
    }
    
    res.json({
      plan
    });
  } catch (error) {
    console.error('获取学习计划详情错误:', error);
    res.status(500).json({ error: '获取学习计划详情失败' });
  }
});

// 创建学习计划
router.post('/', (req, res) => {
  try {
    const {
      title, description, duration, difficulty, category, tags, objectives, modules, prerequisites, targetAudience, estimatedHours
    } = req.body;
    
    if (!title || !description || !duration) {
      return res.status(400).json({ error: '缺少必要参数' });
    }
    
    // 检查标题是否已存在
    if (plans.find(p => p.title === title)) {
      return res.status(400).json({ error: '学习计划标题已存在' });
    }
    
    const newPlan = {
      id: plans.length + 1,
      title,
      description,
      duration,
      difficulty: difficulty || '初级',
      category: category || '未分类',
      tags: tags || [],
      objectives: objectives || [],
      modules: modules || [],
      prerequisites: prerequisites || [],
      targetAudience: targetAudience || '通用',
      estimatedHours: estimatedHours || 0,
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'admin', // 这里应该从token中获取
      enrolledCount: 0,
      completionRate: 0
    };
    
    plans.push(newPlan);
    
    res.status(201).json({
      message: '学习计划创建成功',
      plan: newPlan
    });
  } catch (error) {
    console.error('创建学习计划错误:', error);
    res.status(500).json({ error: '创建学习计划失败' });
  }
});

// 更新学习计划
router.put('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    const planIndex = plans.findIndex(p => p.id === parseInt(id));
    if (planIndex === -1) {
      return res.status(404).json({ error: '学习计划不存在' });
    }
    
    // 更新学习计划信息
    Object.keys(updateData).forEach(key => {
      if (key !== 'id' && key !== 'createdAt' && key !== 'createdBy') {
        plans[planIndex][key] = updateData[key];
      }
    });
    
    plans[planIndex].updatedAt = new Date().toISOString();
    
    res.json({
      message: '学习计划更新成功',
      plan: plans[planIndex]
    });
  } catch (error) {
    console.error('更新学习计划错误:', error);
    res.status(500).json({ error: '更新学习计划失败' });
  }
});

// 更新学习计划状态
router.put('/:id/status', (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    if (!['active', 'inactive'].includes(status)) {
      return res.status(400).json({ error: '状态值无效' });
    }
    
    const planIndex = plans.findIndex(p => p.id === parseInt(id));
    if (planIndex === -1) {
      return res.status(404).json({ error: '学习计划不存在' });
    }
    
    plans[planIndex].status = status;
    plans[planIndex].updatedAt = new Date().toISOString();
    
    res.json({
      message: '状态更新成功',
      plan: {
        id: plans[planIndex].id,
        title: plans[planIndex].title,
        status: plans[planIndex].status
      }
    });
  } catch (error) {
    console.error('更新学习计划状态错误:', error);
    res.status(500).json({ error: '更新状态失败' });
  }
});

// 删除学习计划
router.delete('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const planIndex = plans.findIndex(p => p.id === parseInt(id));
    
    if (planIndex === -1) {
      return res.status(404).json({ error: '学习计划不存在' });
    }
    
    // 检查是否有学生正在学习
    if (plans[planIndex].enrolledCount > 0) {
      return res.status(400).json({ error: '该学习计划有学生正在学习，无法删除' });
    }
    
    const deletedPlan = plans.splice(planIndex, 1)[0];
    
    res.json({
      message: '学习计划删除成功',
      plan: deletedPlan
    });
  } catch (error) {
    console.error('删除学习计划错误:', error);
    res.status(500).json({ error: '删除学习计划失败' });
  }
});

// 获取学习计划模板
router.get('/templates', (req, res) => {
  try {
    const templates = [
      {
        id: 1,
        name: '前端开发模板',
        description: '标准的前端开发学习计划模板',
        category: '前端开发',
        modules: [
          { title: 'HTML基础', duration: '5天' },
          { title: 'CSS样式', duration: '10天' },
          { title: 'JavaScript基础', duration: '15天' }
        ]
      },
      {
        id: 2,
        name: '后端开发模板',
        description: '标准的后端开发学习计划模板',
        category: '后端开发',
        modules: [
          { title: '编程语言基础', duration: '10天' },
          { title: '数据库基础', duration: '10天' },
          { title: 'Web框架', duration: '15天' }
        ]
      }
    ];
    
    res.json({ templates });
  } catch (error) {
    console.error('获取学习计划模板错误:', error);
    res.status(500).json({ error: '获取学习计划模板失败' });
  }
});

module.exports = router; 