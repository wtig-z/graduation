const express = require('express');
const router = express.Router();

// 获取学习统计报表
router.get('/learning', (req, res) => {
  try {
    const { startDate, endDate, type } = req.query;
    
    // 模拟学习统计数据
    const learningStats = {
      overview: {
        totalUsers: 1250,
        activeUsers: 856,
        totalCourses: 89,
        totalPlans: 45,
        averageCompletionRate: 78.5,
        averageStudyTime: 45 // 分钟
      },
      trends: {
        daily: [
          { date: '2024-01-15', newUsers: 25, activeUsers: 120, completions: 89 },
          { date: '2024-01-16', newUsers: 18, activeUsers: 115, completions: 82 },
          { date: '2024-01-17', newUsers: 22, activeUsers: 108, completions: 75 },
          { date: '2024-01-18', newUsers: 30, activeUsers: 125, completions: 95 },
          { date: '2024-01-19', newUsers: 28, activeUsers: 118, completions: 88 },
          { date: '2024-01-20', newUsers: 35, activeUsers: 130, completions: 102 },
          { date: '2024-01-21', newUsers: 32, activeUsers: 122, completions: 91 }
        ],
        weekly: [
          { week: '2024-W01', newUsers: 180, activeUsers: 850, completions: 620 },
          { week: '2024-W02', newUsers: 195, activeUsers: 920, completions: 680 },
          { week: '2024-W03', newUsers: 210, activeUsers: 980, completions: 720 }
        ],
        monthly: [
          { month: '2024-01', newUsers: 750, activeUsers: 3500, completions: 2800 },
          { month: '2024-02', newUsers: 820, activeUsers: 3800, completions: 3100 },
          { month: '2024-03', newUsers: 890, activeUsers: 4100, completions: 3400 }
        ]
      },
      byCategory: {
        '前端开发': { users: 450, courses: 25, completionRate: 82.5 },
        '后端开发': { users: 380, courses: 20, completionRate: 75.2 },
        '人工智能': { users: 220, courses: 15, completionRate: 68.8 },
        '数据科学': { users: 200, courses: 29, completionRate: 71.3 }
      },
      byDifficulty: {
        '初级': { users: 680, completionRate: 85.2 },
        '中级': { users: 420, completionRate: 72.8 },
        '高级': { users: 150, completionRate: 58.5 }
      }
    };
    
    res.json(learningStats);
  } catch (error) {
    console.error('获取学习统计报表错误:', error);
    res.status(500).json({ error: '获取学习统计报表失败' });
  }
});

// 获取活动统计报表
router.get('/activity', (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    // 模拟活动统计数据
    const activityStats = {
      overview: {
        totalLogins: 12500,
        totalPageViews: 89000,
        totalRecommendationClicks: 15600,
        averageSessionDuration: 25 // 分钟
      },
      userActivity: {
        dailyActiveUsers: 856,
        weeklyActiveUsers: 2100,
        monthlyActiveUsers: 8500,
        retentionRate: {
          day1: 85.2,
          day7: 65.8,
          day30: 45.3
        }
      },
      pageViews: {
        '/dashboard': 25000,
        '/courses': 18000,
        '/plans': 12000,
        '/recommendations': 15600,
        '/profile': 8400
      },
      userBehavior: {
        averageCoursesPerUser: 3.2,
        averagePlansPerUser: 1.8,
        averageStudyTimePerDay: 45,
        mostActiveTime: '19:00-22:00'
      }
    };
    
    res.json(activityStats);
  } catch (error) {
    console.error('获取活动统计报表错误:', error);
    res.status(500).json({ error: '获取活动统计报表失败' });
  }
});

// 获取自定义报表
router.get('/custom', (req, res) => {
  try {
    const { 
      metrics, 
      dimensions, 
      filters, 
      startDate, 
      endDate,
      groupBy,
      sortBy,
      limit = 100
    } = req.query;
    
    // 模拟自定义报表数据
    const customReport = {
      metadata: {
        metrics: metrics ? metrics.split(',') : ['totalUsers', 'completionRate'],
        dimensions: dimensions ? dimensions.split(',') : ['category', 'difficulty'],
        filters: filters ? JSON.parse(filters) : {},
        dateRange: { startDate, endDate }
      },
      data: [
        {
          category: '前端开发',
          difficulty: '初级',
          totalUsers: 450,
          completionRate: 82.5,
          averageStudyTime: 42,
          totalCourses: 25
        },
        {
          category: '前端开发',
          difficulty: '中级',
          totalUsers: 280,
          completionRate: 75.2,
          averageStudyTime: 58,
          totalCourses: 18
        },
        {
          category: '后端开发',
          difficulty: '初级',
          totalUsers: 380,
          completionRate: 78.8,
          averageStudyTime: 45,
          totalCourses: 20
        },
        {
          category: '后端开发',
          difficulty: '中级',
          totalUsers: 220,
          completionRate: 68.5,
          averageStudyTime: 65,
          totalCourses: 15
        },
        {
          category: '人工智能',
          difficulty: '中级',
          totalUsers: 220,
          completionRate: 68.8,
          averageStudyTime: 75,
          totalCourses: 15
        }
      ],
      summary: {
        totalRows: 5,
        totalUsers: 1550,
        averageCompletionRate: 74.8,
        averageStudyTime: 57
      }
    };
    
    res.json(customReport);
  } catch (error) {
    console.error('获取自定义报表错误:', error);
    res.status(500).json({ error: '获取自定义报表失败' });
  }
});

// 导出报表
router.get('/export', (req, res) => {
  try {
    const { type, format = 'csv', startDate, endDate } = req.query;
    
    // 根据类型生成不同的报表数据
    let reportData = [];
    let filename = '';
    
    switch (type) {
      case 'learning':
        reportData = [
          ['日期', '新增用户', '活跃用户', '完成数', '平均学习时长(分钟)'],
          ['2024-01-15', '25', '120', '89', '45'],
          ['2024-01-16', '18', '115', '82', '42'],
          ['2024-01-17', '22', '108', '75', '40'],
          ['2024-01-18', '30', '125', '95', '48'],
          ['2024-01-19', '28', '118', '88', '46'],
          ['2024-01-20', '35', '130', '102', '50'],
          ['2024-01-21', '32', '122', '91', '44']
        ];
        filename = 'learning_report';
        break;
        
      case 'activity':
        reportData = [
          ['页面', '访问次数', '独立用户', '平均停留时间(分钟)'],
          ['/dashboard', '25000', '1250', '8'],
          ['/courses', '18000', '980', '12'],
          ['/plans', '12000', '650', '15'],
          ['/recommendations', '15600', '890', '6'],
          ['/profile', '8400', '420', '5']
        ];
        filename = 'activity_report';
        break;
        
      case 'custom':
        reportData = [
          ['分类', '难度', '用户数', '完成率(%)', '平均学习时长(分钟)'],
          ['前端开发', '初级', '450', '82.5', '42'],
          ['前端开发', '中级', '280', '75.2', '58'],
          ['后端开发', '初级', '380', '78.8', '45'],
          ['后端开发', '中级', '220', '68.5', '65'],
          ['人工智能', '中级', '220', '68.8', '75']
        ];
        filename = 'custom_report';
        break;
        
      default:
        return res.status(400).json({ error: '不支持的报表类型' });
    }
    
    // 生成CSV内容
    const csvContent = reportData
      .map(row => row.map(field => `"${field}"`).join(','))
      .join('\n');
    
    const timestamp = new Date().toISOString().split('T')[0];
    const finalFilename = `${filename}_${timestamp}.csv`;
    
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="${finalFilename}"`);
    res.send(csvContent);
  } catch (error) {
    console.error('导出报表错误:', error);
    res.status(500).json({ error: '导出报表失败' });
  }
});

// 获取报表配置
router.get('/config', (req, res) => {
  try {
    const reportConfig = {
      availableMetrics: [
        { key: 'totalUsers', label: '总用户数', type: 'number' },
        { key: 'activeUsers', label: '活跃用户数', type: 'number' },
        { key: 'completionRate', label: '完成率', type: 'percentage' },
        { key: 'averageStudyTime', label: '平均学习时长', type: 'duration' },
        { key: 'totalCourses', label: '课程总数', type: 'number' },
        { key: 'totalPlans', label: '计划总数', type: 'number' }
      ],
      availableDimensions: [
        { key: 'category', label: '分类', type: 'string' },
        { key: 'difficulty', label: '难度', type: 'string' },
        { key: 'semester', label: '学期', type: 'string' },
        { key: 'major', label: '专业', type: 'string' },
        { key: 'grade', label: '年级', type: 'string' }
      ],
      availableFilters: [
        { key: 'dateRange', label: '日期范围', type: 'daterange' },
        { key: 'status', label: '状态', type: 'select' },
        { key: 'category', label: '分类', type: 'select' },
        { key: 'difficulty', label: '难度', type: 'select' }
      ],
      reportTemplates: [
        {
          id: 1,
          name: '学习进度报表',
          description: '显示用户学习进度和完成情况',
          metrics: ['totalUsers', 'completionRate', 'averageStudyTime'],
          dimensions: ['category', 'difficulty']
        },
        {
          id: 2,
          name: '用户活跃度报表',
          description: '分析用户活跃度和行为模式',
          metrics: ['activeUsers', 'averageStudyTime'],
          dimensions: ['category', 'major']
        },
        {
          id: 3,
          name: '课程效果报表',
          description: '评估课程效果和受欢迎程度',
          metrics: ['totalUsers', 'completionRate'],
          dimensions: ['category', 'semester']
        }
      ]
    };
    
    res.json(reportConfig);
  } catch (error) {
    console.error('获取报表配置错误:', error);
    res.status(500).json({ error: '获取报表配置失败' });
  }
});

module.exports = router; 