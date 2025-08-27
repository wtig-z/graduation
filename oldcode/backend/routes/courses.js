const express = require('express');
const router = express.Router();

// 模拟课程数据
const courses = [
  {
    id: 1,
    name: '高等数学A',
    type: 'required', // required: 必修, elective: 选修
    credits: 4,
    semester: '2023-1',
    score: 85,
    status: 'completed', // completed: 已完成, in_progress: 进行中, not_started: 未开始
    teacher: '张教授',
    description: '微积分、线性代数基础'
  },
  {
    id: 2,
    name: '程序设计基础',
    type: 'required',
    credits: 3,
    semester: '2023-1',
    score: 92,
    status: 'completed',
    teacher: '李教授',
    description: 'C语言程序设计基础'
  },
  {
    id: 3,
    name: '数据结构',
    type: 'required',
    credits: 4,
    semester: '2023-2',
    score: 88,
    status: 'completed',
    teacher: '王教授',
    description: '数据结构与算法基础'
  },
  {
    id: 4,
    name: '人工智能导论',
    type: 'elective',
    credits: 2,
    semester: '2023-2',
    score: 95,
    status: 'completed',
    teacher: '陈教授',
    description: '人工智能基础概念与应用'
  },
  {
    id: 5,
    name: '机器学习',
    type: 'elective',
    credits: 3,
    semester: '2024-1',
    score: null,
    status: 'in_progress',
    teacher: '刘教授',
    description: '机器学习算法与实践'
  },
  {
    id: 6,
    name: '深度学习',
    type: 'elective',
    credits: 3,
    semester: '2024-1',
    score: null,
    status: 'not_started',
    teacher: '赵教授',
    description: '深度学习理论与实践'
  }
];

// 获取用户课程记录
router.get('/', (req, res) => {
  try {
    // 这里应该从token中获取用户ID，暂时使用模拟数据
    const userId = 1;
    
    // 按学期分组
    const coursesBySemester = {};
    courses.forEach(course => {
      if (!coursesBySemester[course.semester]) {
        coursesBySemester[course.semester] = [];
      }
      coursesBySemester[course.semester].push(course);
    });

    // 计算学分统计
    const totalCredits = courses.reduce((sum, course) => sum + course.credits, 0);
    const completedCredits = courses
      .filter(course => course.status === 'completed')
      .reduce((sum, course) => sum + course.credits, 0);
    const requiredCredits = courses
      .filter(course => course.type === 'required')
      .reduce((sum, course) => sum + course.credits, 0);
    const electiveCredits = courses
      .filter(course => course.type === 'elective')
      .reduce((sum, course) => sum + course.credits, 0);

    // 按类型分类
    const requiredCourses = courses.filter(course => course.type === 'required');
    const electiveCourses = courses.filter(course => course.type === 'elective');

    res.json({
      courses,
      coursesBySemester,
      summary: {
        totalCredits,
        completedCredits,
        requiredCredits,
        electiveCredits,
        requiredCourses,
        electiveCourses
      }
    });
  } catch (error) {
    console.error('获取课程记录错误:', error);
    res.status(500).json({ error: '获取课程记录失败' });
  }
});

// 获取指定学期的课程
router.get('/semester/:semester', (req, res) => {
  try {
    const { semester } = req.params;
    const semesterCourses = courses.filter(course => course.semester === semester);
    
    if (semesterCourses.length === 0) {
      return res.status(404).json({ error: '该学期没有课程记录' });
    }

    res.json({
      semester,
      courses: semesterCourses
    });
  } catch (error) {
    console.error('获取学期课程错误:', error);
    res.status(500).json({ error: '获取学期课程失败' });
  }
});

// 获取指定类型的课程
router.get('/type/:type', (req, res) => {
  try {
    const { type } = req.params;
    
    if (type !== 'required' && type !== 'elective') {
      return res.status(400).json({ error: '课程类型无效' });
    }

    const typeCourses = courses.filter(course => course.type === type);
    
    res.json({
      type,
      courses: typeCourses
    });
  } catch (error) {
    console.error('获取类型课程错误:', error);
    res.status(500).json({ error: '获取类型课程失败' });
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

    res.json({
      course
    });
  } catch (error) {
    console.error('获取课程详情错误:', error);
    res.status(500).json({ error: '获取课程详情失败' });
  }
});

// 获取学分统计
router.get('/summary/credits', (req, res) => {
  try {
    const totalCredits = courses.reduce((sum, course) => sum + course.credits, 0);
    const completedCredits = courses
      .filter(course => course.status === 'completed')
      .reduce((sum, course) => sum + course.credits, 0);
    const requiredCredits = courses
      .filter(course => course.type === 'required')
      .reduce((sum, course) => sum + course.credits, 0);
    const electiveCredits = courses
      .filter(course => course.type === 'elective')
      .reduce((sum, course) => sum + course.credits, 0);

    res.json({
      totalCredits,
      completedCredits,
      requiredCredits,
      electiveCredits,
      completionRate: Math.round((completedCredits / totalCredits) * 100)
    });
  } catch (error) {
    console.error('获取学分统计错误:', error);
    res.status(500).json({ error: '获取学分统计失败' });
  }
});

module.exports = router; 