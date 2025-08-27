const express = require('express');
const router = express.Router();

// 模拟推荐资源数据库
const recommendations = [
  {
    id: 1,
    title: 'JavaScript 高级教程',
    type: 'course',
    description: '深入学习JavaScript高级特性',
    content: 'https://example.com/js-advanced',
    status: 'active',
    category: '编程',
    tags: ['JavaScript', '前端', '高级'],
    priority: 1,
    targetAudience: '中级开发者',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-20T15:00:00Z',
    createdBy: 'admin',
    viewCount: 1250,
    clickCount: 890
  },
  {
    id: 2,
    title: 'Vue.js 实战指南',
    type: 'document',
    description: 'Vue.js框架实战开发指南',
    content: 'https://example.com/vue-guide',
    status: 'active',
    category: '前端框架',
    tags: ['Vue.js', '前端', '实战'],
    priority: 2,
    targetAudience: '初级开发者',
    createdAt: '2024-01-14T14:20:00Z',
    updatedAt: '2024-01-19T10:30:00Z',
    createdBy: 'content_manager',
    viewCount: 980,
    clickCount: 650
  },
  {
    id: 3,
    title: '机器学习入门',
    type: 'video',
    description: '机器学习基础概念与实践',
    content: 'https://example.com/ml-intro',
    status: 'active',
    category: '人工智能',
    tags: ['机器学习', 'AI', '入门'],
    priority: 3,
    targetAudience: '初学者',
    createdAt: '2024-01-13T09:15:00Z',
    updatedAt: '2024-01-18T16:45:00Z',
    createdBy: 'admin',
    viewCount: 2100,
    clickCount: 1450
  }
];

// 获取推荐资源列表
router.get('/', (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 20, 
      status, 
      type, 
      category,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;
    
    let filteredRecommendations = [...recommendations];
    
    // 状态筛选
    if (status) {
      filteredRecommendations = filteredRecommendations.filter(rec => rec.status === status);
    }
    
    // 类型筛选
    if (type) {
      filteredRecommendations = filteredRecommendations.filter(rec => rec.type === type);
    }
    
    // 分类筛选
    if (category) {
      filteredRecommendations = filteredRecommendations.filter(rec => rec.category === category);
    }
    
    // 搜索筛选
    if (search) {
      const searchLower = search.toLowerCase();
      filteredRecommendations = filteredRecommendations.filter(rec => 
        rec.title.toLowerCase().includes(searchLower) ||
        rec.description.toLowerCase().includes(searchLower) ||
        rec.tags.some(tag => tag.toLowerCase().includes(searchLower))
      );
    }
    
    // 排序
    filteredRecommendations.sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case 'title':
          aValue = a.title;
          bValue = b.title;
          break;
        case 'priority':
          aValue = a.priority;
          bValue = b.priority;
          break;
        case 'viewCount':
          aValue = a.viewCount;
          bValue = b.viewCount;
          break;
        case 'clickCount':
          aValue = a.clickCount;
          bValue = b.clickCount;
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
    const paginatedRecommendations = filteredRecommendations.slice(startIndex, endIndex);
    
    res.json({
      total: filteredRecommendations.length,
      page: parseInt(page),
      limit: parseInt(limit),
      recommendations: paginatedRecommendations
    });
  } catch (error) {
    console.error('获取推荐资源列表错误:', error);
    res.status(500).json({ error: '获取推荐资源列表失败' });
  }
});

// 获取推荐资源详情
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const recommendation = recommendations.find(r => r.id === parseInt(id));
    
    if (!recommendation) {
      return res.status(404).json({ error: '推荐资源不存在' });
    }
    
    res.json({
      recommendation
    });
  } catch (error) {
    console.error('获取推荐资源详情错误:', error);
    res.status(500).json({ error: '获取推荐资源详情失败' });
  }
});

// 创建推荐资源
router.post('/', (req, res) => {
  try {
    const {
      title, type, description, content, category, tags, priority, targetAudience
    } = req.body;
    
    if (!title || !type || !description) {
      return res.status(400).json({ error: '缺少必要参数' });
    }
    
    // 检查标题是否已存在
    if (recommendations.find(r => r.title === title)) {
      return res.status(400).json({ error: '推荐资源标题已存在' });
    }
    
    const newRecommendation = {
      id: recommendations.length + 1,
      title,
      type,
      description,
      content: content || '',
      status: 'active',
      category: category || '未分类',
      tags: tags || [],
      priority: priority || 1,
      targetAudience: targetAudience || '通用',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'admin', // 这里应该从token中获取
      viewCount: 0,
      clickCount: 0
    };
    
    recommendations.push(newRecommendation);
    
    res.status(201).json({
      message: '推荐资源创建成功',
      recommendation: newRecommendation
    });
  } catch (error) {
    console.error('创建推荐资源错误:', error);
    res.status(500).json({ error: '创建推荐资源失败' });
  }
});

// 更新推荐资源
router.put('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    const recommendationIndex = recommendations.findIndex(r => r.id === parseInt(id));
    if (recommendationIndex === -1) {
      return res.status(404).json({ error: '推荐资源不存在' });
    }
    
    // 更新推荐资源信息
    Object.keys(updateData).forEach(key => {
      if (key !== 'id' && key !== 'createdAt' && key !== 'createdBy') {
        recommendations[recommendationIndex][key] = updateData[key];
      }
    });
    
    recommendations[recommendationIndex].updatedAt = new Date().toISOString();
    
    res.json({
      message: '推荐资源更新成功',
      recommendation: recommendations[recommendationIndex]
    });
  } catch (error) {
    console.error('更新推荐资源错误:', error);
    res.status(500).json({ error: '更新推荐资源失败' });
  }
});

// 更新推荐资源状态
router.put('/:id/status', (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    if (!['active', 'inactive'].includes(status)) {
      return res.status(400).json({ error: '状态值无效' });
    }
    
    const recommendationIndex = recommendations.findIndex(r => r.id === parseInt(id));
    if (recommendationIndex === -1) {
      return res.status(404).json({ error: '推荐资源不存在' });
    }
    
    recommendations[recommendationIndex].status = status;
    recommendations[recommendationIndex].updatedAt = new Date().toISOString();
    
    res.json({
      message: '状态更新成功',
      recommendation: {
        id: recommendations[recommendationIndex].id,
        title: recommendations[recommendationIndex].title,
        status: recommendations[recommendationIndex].status
      }
    });
  } catch (error) {
    console.error('更新推荐资源状态错误:', error);
    res.status(500).json({ error: '更新状态失败' });
  }
});

// 删除推荐资源
router.delete('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const recommendationIndex = recommendations.findIndex(r => r.id === parseInt(id));
    
    if (recommendationIndex === -1) {
      return res.status(404).json({ error: '推荐资源不存在' });
    }
    
    const deletedRecommendation = recommendations.splice(recommendationIndex, 1)[0];
    
    res.json({
      message: '推荐资源删除成功',
      recommendation: deletedRecommendation
    });
  } catch (error) {
    console.error('删除推荐资源错误:', error);
    res.status(500).json({ error: '删除推荐资源失败' });
  }
});

// 获取推荐类型列表
router.get('/types', (req, res) => {
  try {
    const types = [
      { value: 'course', label: '课程' },
      { value: 'document', label: '文档' },
      { value: 'video', label: '视频' },
      { value: 'article', label: '文章' },
      { value: 'tool', label: '工具' }
    ];
    
    res.json({ types });
  } catch (error) {
    console.error('获取推荐类型列表错误:', error);
    res.status(500).json({ error: '获取推荐类型列表失败' });
  }
});

// 获取推荐策略列表
router.get('/strategies', (req, res) => {
  try {
    const strategies = [
      {
        id: 1,
        name: '基于用户兴趣',
        description: '根据用户的学习兴趣和偏好推荐',
        status: 'active',
        priority: 1
      },
      {
        id: 2,
        name: '基于学习进度',
        description: '根据用户当前的学习进度推荐',
        status: 'active',
        priority: 2
      },
      {
        id: 3,
        name: '热门推荐',
        description: '推荐当前最热门的资源',
        status: 'active',
        priority: 3
      }
    ];
    
    res.json({ strategies });
  } catch (error) {
    console.error('获取推荐策略列表错误:', error);
    res.status(500).json({ error: '获取推荐策略列表失败' });
  }
});

module.exports = router; 