const express = require('express');
const router = express.Router();

// 模拟学习计划数据
const learningPlans = [
  {
    id: 1,
    userId: 1,
    title: '机器学习学习计划',
    description: '系统学习机器学习基础知识和实践技能',
    type: 'course',
    resourceId: 6,
    resourceTitle: '机器学习进阶',
    startDate: '2024-01-15',
    endDate: '2024-04-15',
    status: 'in_progress', // not_started, in_progress, completed, paused
    progress: 65,
    milestones: [
      {
        id: 1,
        title: '完成基础理论学习',
        description: '掌握机器学习基本概念和算法原理',
        dueDate: '2024-02-15',
        completed: true,
        completedDate: '2024-02-10'
      },
      {
        id: 2,
        title: '完成实践项目',
        description: '实现一个完整的机器学习项目',
        dueDate: '2024-03-15',
        completed: false,
        completedDate: null
      },
      {
        id: 3,
        title: '项目答辩',
        description: '向导师展示学习成果',
        dueDate: '2024-04-15',
        completed: false,
        completedDate: null
      }
    ],
    dailyTasks: [
      {
        id: 1,
        title: '观看课程视频',
        description: '每天观看1-2小时课程视频',
        frequency: 'daily',
        completed: true,
        completedDate: '2024-02-20'
      },
      {
        id: 2,
        title: '完成练习题',
        description: '完成当天课程的配套练习题',
        frequency: 'daily',
        completed: true,
        completedDate: '2024-02-20'
      },
      {
        id: 3,
        title: '代码实践',
        description: '编写和调试机器学习代码',
        frequency: 'daily',
        completed: false,
        completedDate: null
      }
    ],
    createdAt: '2024-01-10',
    updatedAt: '2024-02-20'
  },
  {
    id: 2,
    userId: 1,
    title: '数据结构强化',
    description: '通过专项辅导提升数据结构掌握程度',
    type: 'tutorial',
    resourceId: 5,
    resourceTitle: '小班辅导：算法设计',
    startDate: '2024-02-01',
    endDate: '2024-05-01',
    status: 'in_progress',
    progress: 30,
    milestones: [
      {
        id: 4,
        title: '基础概念复习',
        description: '复习数据结构基本概念',
        dueDate: '2024-02-15',
        completed: true,
        completedDate: '2024-02-12'
      },
      {
        id: 5,
        title: '算法练习',
        description: '完成算法设计练习',
        dueDate: '2024-03-15',
        completed: false,
        completedDate: null
      },
      {
        id: 6,
        title: '综合测试',
        description: '参加综合能力测试',
        dueDate: '2024-04-15',
        completed: false,
        completedDate: null
      }
    ],
    dailyTasks: [
      {
        id: 4,
        title: '参加辅导课',
        description: '每周参加2次小班辅导',
        frequency: 'weekly',
        completed: true,
        completedDate: '2024-02-18'
      },
      {
        id: 5,
        title: '完成作业',
        description: '完成辅导老师布置的作业',
        frequency: 'weekly',
        completed: false,
        completedDate: null
      }
    ],
    createdAt: '2024-01-25',
    updatedAt: '2024-02-18'
  }
];

// 获取用户学习计划列表
router.get('/', (req, res) => {
  try {
    // 这里应该从token中获取用户ID，暂时使用模拟数据
    const userId = 1;
    
    const userPlans = learningPlans.filter(plan => plan.userId === userId);
    
    // 按状态分组
    const plansByStatus = {
      not_started: userPlans.filter(plan => plan.status === 'not_started'),
      in_progress: userPlans.filter(plan => plan.status === 'in_progress'),
      completed: userPlans.filter(plan => plan.status === 'completed'),
      paused: userPlans.filter(plan => plan.status === 'paused')
    };

    res.json({
      plans: userPlans,
      plansByStatus,
      total: userPlans.length
    });
  } catch (error) {
    console.error('获取学习计划错误:', error);
    res.status(500).json({ error: '获取学习计划失败' });
  }
});

// 获取指定学习计划详情
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const userId = 1; // 模拟用户ID
    
    const plan = learningPlans.find(p => p.id === parseInt(id) && p.userId === userId);
    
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
    const { title, description, type, resourceId, resourceTitle, startDate, endDate } = req.body;
    const userId = 1; // 模拟用户ID
    
    if (!title || !type || !resourceId) {
      return res.status(400).json({ error: '缺少必要参数' });
    }

    const newPlan = {
      id: learningPlans.length + 1,
      userId,
      title,
      description: description || '',
      type,
      resourceId,
      resourceTitle,
      startDate: startDate || new Date().toISOString().split('T')[0],
      endDate: endDate || null,
      status: 'not_started',
      progress: 0,
      milestones: [],
      dailyTasks: [],
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    };

    learningPlans.push(newPlan);

    res.status(201).json({
      message: '学习计划创建成功',
      plan: newPlan
    });
  } catch (error) {
    console.error('创建学习计划错误:', error);
    res.status(500).json({ error: '创建学习计划失败' });
  }
});

// 更新学习计划状态
router.put('/:id/status', (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const userId = 1; // 模拟用户ID
    
    const planIndex = learningPlans.findIndex(p => p.id === parseInt(id) && p.userId === userId);
    
    if (planIndex === -1) {
      return res.status(404).json({ error: '学习计划不存在' });
    }

    if (!['not_started', 'in_progress', 'completed', 'paused'].includes(status)) {
      return res.status(400).json({ error: '状态值无效' });
    }

    learningPlans[planIndex].status = status;
    learningPlans[planIndex].updatedAt = new Date().toISOString().split('T')[0];

    res.json({
      message: '状态更新成功',
      plan: learningPlans[planIndex]
    });
  } catch (error) {
    console.error('更新学习计划状态错误:', error);
    res.status(500).json({ error: '更新学习计划状态失败' });
  }
});

// 更新学习进度
router.put('/:id/progress', (req, res) => {
  try {
    const { id } = req.params;
    const { progress } = req.body;
    const userId = 1; // 模拟用户ID
    
    if (progress < 0 || progress > 100) {
      return res.status(400).json({ error: '进度值必须在0-100之间' });
    }

    const planIndex = learningPlans.findIndex(p => p.id === parseInt(id) && p.userId === userId);
    
    if (planIndex === -1) {
      return res.status(404).json({ error: '学习计划不存在' });
    }

    learningPlans[planIndex].progress = progress;
    learningPlans[planIndex].updatedAt = new Date().toISOString().split('T')[0];

    // 如果进度达到100%，自动设置为完成状态
    if (progress === 100) {
      learningPlans[planIndex].status = 'completed';
    }

    res.json({
      message: '进度更新成功',
      plan: learningPlans[planIndex]
    });
  } catch (error) {
    console.error('更新学习进度错误:', error);
    res.status(500).json({ error: '更新学习进度失败' });
  }
});

// 完成任务
router.post('/:id/tasks/:taskId/complete', (req, res) => {
  try {
    const { id, taskId } = req.params;
    const userId = 1; // 模拟用户ID
    
    const plan = learningPlans.find(p => p.id === parseInt(id) && p.userId === userId);
    
    if (!plan) {
      return res.status(404).json({ error: '学习计划不存在' });
    }

    const task = plan.dailyTasks.find(t => t.id === parseInt(taskId));
    
    if (!task) {
      return res.status(404).json({ error: '任务不存在' });
    }

    task.completed = true;
    task.completedDate = new Date().toISOString().split('T')[0];
    plan.updatedAt = new Date().toISOString().split('T')[0];

    // 重新计算进度
    const completedTasks = plan.dailyTasks.filter(t => t.completed).length;
    const totalTasks = plan.dailyTasks.length;
    if (totalTasks > 0) {
      plan.progress = Math.round((completedTasks / totalTasks) * 100);
    }

    res.json({
      message: '任务完成',
      task,
      plan
    });
  } catch (error) {
    console.error('完成任务错误:', error);
    res.status(500).json({ error: '完成任务失败' });
  }
});

// 完成里程碑
router.post('/:id/milestones/:milestoneId/complete', (req, res) => {
  try {
    const { id, milestoneId } = req.params;
    const userId = 1; // 模拟用户ID
    
    const plan = learningPlans.find(p => p.id === parseInt(id) && p.userId === userId);
    
    if (!plan) {
      return res.status(404).json({ error: '学习计划不存在' });
    }

    const milestone = plan.milestones.find(m => m.id === parseInt(milestoneId));
    
    if (!milestone) {
      return res.status(404).json({ error: '里程碑不存在' });
    }

    milestone.completed = true;
    milestone.completedDate = new Date().toISOString().split('T')[0];
    plan.updatedAt = new Date().toISOString().split('T')[0];

    res.json({
      message: '里程碑完成',
      milestone,
      plan
    });
  } catch (error) {
    console.error('完成里程碑错误:', error);
    res.status(500).json({ error: '完成里程碑失败' });
  }
});

// 删除学习计划
router.delete('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const userId = 1; // 模拟用户ID
    
    const planIndex = learningPlans.findIndex(p => p.id === parseInt(id) && p.userId === userId);
    
    if (planIndex === -1) {
      return res.status(404).json({ error: '学习计划不存在' });
    }

    learningPlans.splice(planIndex, 1);

    res.json({
      message: '学习计划删除成功'
    });
  } catch (error) {
    console.error('删除学习计划错误:', error);
    res.status(500).json({ error: '删除学习计划失败' });
  }
});

// 获取学习统计
router.get('/stats/summary', (req, res) => {
  try {
    const userId = 1; // 模拟用户ID
    const userPlans = learningPlans.filter(plan => plan.userId === userId);
    
    const totalPlans = userPlans.length;
    const completedPlans = userPlans.filter(plan => plan.status === 'completed').length;
    const inProgressPlans = userPlans.filter(plan => plan.status === 'in_progress').length;
    const averageProgress = userPlans.length > 0 
      ? Math.round(userPlans.reduce((sum, plan) => sum + plan.progress, 0) / userPlans.length)
      : 0;

    res.json({
      summary: {
        totalPlans,
        completedPlans,
        inProgressPlans,
        averageProgress
      }
    });
  } catch (error) {
    console.error('获取学习统计错误:', error);
    res.status(500).json({ error: '获取学习统计失败' });
  }
});

module.exports = router; 