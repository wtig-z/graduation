const express = require('express');
const router = express.Router();

// 模拟推荐资源数据
const recommendations = {
  // 必修入门推荐
  required: [
    {
      id: 1,
      type: 'required',
      title: '高等数学A',
      description: '微积分、线性代数基础，计算机专业必修课程',
      reason: '根据你的专业要求，这是计算机专业的核心基础课程',
      objectives: '掌握微积分和线性代数的基本概念和计算方法',
      duration: '16周',
      difficulty: '初级',
      tags: ['数学', '基础', '必修'],
      image: 'https://via.placeholder.com/300x200/4CAF50/FFFFFF?text=高等数学',
      rating: 4.5,
      students: 120,
      credits: 4,
      teacher: '张教授',
      semester: '2024-1'
    },
    {
      id: 2,
      type: 'required',
      title: '程序设计基础',
      description: 'C语言程序设计基础，培养编程思维',
      reason: '作为计算机专业学生，编程能力是必备技能',
      objectives: '掌握C语言语法，培养结构化编程思维',
      duration: '16周',
      difficulty: '初级',
      tags: ['编程', 'C语言', '必修'],
      image: 'https://via.placeholder.com/300x200/2196F3/FFFFFF?text=程序设计',
      rating: 4.8,
      students: 150,
      credits: 3,
      teacher: '李教授',
      semester: '2024-1'
    }
  ],
  
  // 弱科补弱推荐
  weak: [
    {
      id: 3,
      type: 'weak',
      title: '高等数学强化班',
      description: '针对数学基础薄弱学生的专项辅导课程',
      reason: '根据你的成绩分析，数学需要重点加强',
      objectives: '巩固数学基础，提高解题能力',
      duration: '8周',
      difficulty: '初级',
      tags: ['数学', '强化', '辅导'],
      image: 'https://via.placeholder.com/300x200/FF9800/FFFFFF?text=数学强化',
      rating: 4.6,
      students: 45,
      credits: 2,
      teacher: '张教授',
      semester: '2024-1'
    },
    {
      id: 4,
      type: 'weak',
      title: '数据结构难点解析',
      description: '深入讲解数据结构中的难点概念和解题技巧',
      reason: '数据结构是你的薄弱环节，需要专项突破',
      objectives: '掌握数据结构核心概念，提高算法思维',
      duration: '2小时30分钟',
      difficulty: '中级',
      tags: ['数据结构', '难点', '视频'],
      image: 'https://via.placeholder.com/300x200/9C27B0/FFFFFF?text=数据结构',
      rating: 4.7,
      views: 320,
      teacher: '王教授'
    },
    {
      id: 5,
      type: 'weak',
      title: '小班辅导：算法设计',
      description: '小班制算法设计辅导，针对性解决学习困难',
      reason: '算法设计需要个性化指导，小班制更适合你',
      objectives: '掌握常用算法，提高编程效率',
      duration: '每周2次',
      difficulty: '中级',
      tags: ['算法', '小班', '辅导'],
      image: 'https://via.placeholder.com/300x200/607D8B/FFFFFF?text=算法辅导',
      rating: 4.9,
      students: 12,
      teacher: '陈教授',
      maxStudents: 15
    }
  ],
  
  // 优科进阶推荐
  advanced: [
    {
      id: 6,
      type: 'advanced',
      title: '机器学习进阶',
      description: '深度学习算法理论与实践，适合有基础的学生',
      reason: '你在数学和编程方面表现优秀，适合学习前沿技术',
      objectives: '掌握机器学习核心算法，能够独立开发AI应用',
      duration: '16周',
      difficulty: '高级',
      tags: ['机器学习', '深度学习', '进阶'],
      image: 'https://via.placeholder.com/300x200/E91E63/FFFFFF?text=机器学习',
      rating: 4.8,
      students: 80,
      credits: 3,
      teacher: '刘教授',
      semester: '2024-2'
    },
    {
      id: 7,
      type: 'advanced',
      title: 'AI图像识别项目',
      description: '基于深度学习的图像识别系统开发项目',
      reason: '结合你的技术优势，参与实际项目开发',
      objectives: '完成完整的AI项目，获得实战经验',
      duration: '3个月',
      difficulty: '高级',
      tags: ['AI', '图像识别', '项目'],
      image: 'https://via.placeholder.com/300x200/795548/FFFFFF?text=AI项目',
      rating: 4.9,
      students: 6,
      mentor: '赵教授',
      maxStudents: 8
    },
    {
      id: 8,
      type: 'advanced',
      title: '全国大学生算法竞赛',
      description: '提升算法能力，展示编程实力',
      reason: '你的算法基础扎实，适合参加高水平竞赛',
      objectives: '在竞赛中取得优异成绩，提升算法能力',
      duration: '4个月',
      difficulty: '高级',
      tags: ['竞赛', '算法', '编程'],
      image: 'https://via.placeholder.com/300x200/3F51B5/FFFFFF?text=算法竞赛',
      participants: 200,
      startDate: '2024-03-01',
      endDate: '2024-06-30',
      organizer: '计算机学院'
    }
  ],
  
  // 兴趣拓展推荐
  interest: [
    {
      id: 9,
      type: 'interest',
      title: '人工智能前沿讲座',
      description: '邀请业界专家分享AI最新发展趋势',
      reason: '拓展你的技术视野，了解行业最新动态',
      objectives: '了解AI技术发展趋势，建立行业认知',
      duration: '2小时',
      difficulty: '中级',
      tags: ['AI', '讲座', '前沿'],
      image: 'https://via.placeholder.com/300x200/00BCD4/FFFFFF?text=AI讲座',
      seats: 200,
      registered: 180,
      date: '2024-02-15',
      time: '14:00-16:00',
      speaker: '业界专家',
      location: '学术报告厅'
    },
    {
      id: 10,
      type: 'interest',
      title: '大数据实验室招募',
      description: '参与大数据分析项目，获得实践经验',
      reason: '结合你的技术兴趣，获得实际项目经验',
      objectives: '掌握大数据分析技能，完成实际项目',
      duration: '长期',
      difficulty: '中级',
      tags: ['大数据', '实验室', '实践'],
      image: 'https://via.placeholder.com/300x200/8BC34A/FFFFFF?text=大数据实验室',
      rating: 4.7,
      students: 15,
      mentor: '孙教授',
      maxStudents: 20
    },
    {
      id: 11,
      type: 'interest',
      title: '腾讯AI实验室实习',
      description: '知名企业实习机会，接触前沿技术',
      reason: '你的技术能力符合企业要求，是难得的实习机会',
      objectives: '获得企业实习经验，提升职业竞争力',
      duration: '3个月',
      difficulty: '高级',
      tags: ['实习', '腾讯', 'AI'],
      image: 'https://via.placeholder.com/300x200/FF5722/FFFFFF?text=腾讯实习',
      salary: '面议',
      applicants: 50,
      company: '腾讯',
      location: '深圳'
    }
  ]
};

// 获取推荐资源列表
router.get('/', (req, res) => {
  try {
    const { type, page = 1, limit = 10 } = req.query;
    
    if (type && !recommendations[type]) {
      return res.status(400).json({ error: '推荐类型无效' });
    }

    let resources = [];
    if (type) {
      resources = recommendations[type];
    } else {
      // 如果没有指定类型，返回所有推荐
      Object.values(recommendations).forEach(typeResources => {
        resources.push(...typeResources);
      });
    }

    // 分页处理
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + parseInt(limit);
    const paginatedResources = resources.slice(startIndex, endIndex);

    // 添加缓存头以提高性能
    res.set('Cache-Control', 'public, max-age=300'); // 5分钟缓存
    res.json({
      resources: paginatedResources,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(resources.length / limit),
        totalItems: resources.length,
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    console.error('获取推荐资源错误:', error);
    res.status(500).json({ error: '获取推荐资源失败' });
  }
});

// 获取指定类型的推荐资源
router.get('/type/:type', (req, res) => {
  try {
    const { type } = req.params;
    const { page = 1, limit = 10 } = req.query;
    
    if (!recommendations[type]) {
      return res.status(400).json({ error: '推荐类型无效' });
    }

    const resources = recommendations[type];
    
    // 分页处理
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + parseInt(limit);
    const paginatedResources = resources.slice(startIndex, endIndex);

    // 添加缓存头以提高性能
    res.set('Cache-Control', 'public, max-age=300'); // 5分钟缓存
    res.json({
      type,
      resources: paginatedResources,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(resources.length / limit),
        totalItems: resources.length,
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    console.error('获取类型推荐错误:', error);
    res.status(500).json({ error: '获取类型推荐失败' });
  }
});

// 获取推荐资源详情
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    
    // 在所有类型中查找资源
    let resource = null;
    for (const typeResources of Object.values(recommendations)) {
      resource = typeResources.find(r => r.id === parseInt(id));
      if (resource) break;
    }
    
    if (!resource) {
      return res.status(404).json({ error: '推荐资源不存在' });
    }

    res.json({
      resource
    });
  } catch (error) {
    console.error('获取推荐资源详情错误:', error);
    res.status(500).json({ error: '获取推荐资源详情失败' });
  }
});

// 搜索推荐资源
router.get('/search', (req, res) => {
  try {
    const { q, type, difficulty, tags } = req.query;
    
    let resources = [];
    
    // 根据类型筛选
    if (type && recommendations[type]) {
      resources = recommendations[type];
    } else {
      Object.values(recommendations).forEach(typeResources => {
        resources.push(...typeResources);
      });
    }
    
    // 关键词搜索
    if (q) {
      const query = q.toLowerCase();
      resources = resources.filter(resource => 
        resource.title.toLowerCase().includes(query) ||
        resource.description.toLowerCase().includes(query) ||
        resource.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }
    
    // 难度筛选
    if (difficulty) {
      resources = resources.filter(resource => resource.difficulty === difficulty);
    }
    
    // 标签筛选
    if (tags) {
      const tagArray = tags.split(',');
      resources = resources.filter(resource => 
        tagArray.some(tag => resource.tags.includes(tag))
      );
    }

    res.json({
      resources,
      total: resources.length
    });
  } catch (error) {
    console.error('搜索推荐资源错误:', error);
    res.status(500).json({ error: '搜索推荐资源失败' });
  }
});

// 获取推荐类型统计
router.get('/stats/types', (req, res) => {
  try {
    const stats = {};
    Object.keys(recommendations).forEach(type => {
      stats[type] = recommendations[type].length;
    });
    
    res.json({
      stats
    });
  } catch (error) {
    console.error('获取推荐类型统计错误:', error);
    res.status(500).json({ error: '获取推荐类型统计失败' });
  }
});

module.exports = router; 