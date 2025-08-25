const express = require('express');
const router = express.Router();

// 模拟成绩数据
const scores = [
  {
    id: 1,
    courseId: 1,
    courseName: '高等数学A',
    semester: '2023-1',
    score: 85,
    credit: 4,
    type: 'required',
    teacher: '张教授',
    examDate: '2023-12-20',
    status: 'completed'
  },
  {
    id: 2,
    courseId: 2,
    courseName: '程序设计基础',
    semester: '2023-1',
    score: 92,
    credit: 3,
    type: 'required',
    teacher: '李教授',
    examDate: '2023-12-25',
    status: 'completed'
  },
  {
    id: 3,
    courseId: 3,
    courseName: '数据结构',
    semester: '2023-2',
    score: 88,
    credit: 4,
    type: 'required',
    teacher: '王教授',
    examDate: '2024-06-15',
    status: 'completed'
  },
  {
    id: 4,
    courseId: 4,
    courseName: '人工智能导论',
    semester: '2023-2',
    score: 95,
    credit: 2,
    type: 'elective',
    teacher: '陈教授',
    examDate: '2024-06-20',
    status: 'completed'
  },
  {
    id: 5,
    courseId: 5,
    courseName: '机器学习',
    semester: '2024-1',
    score: null,
    credit: 3,
    type: 'elective',
    teacher: '刘教授',
    examDate: null,
    status: 'in_progress'
  },
  {
    id: 6,
    courseId: 6,
    courseName: '深度学习',
    semester: '2024-1',
    score: null,
    credit: 3,
    type: 'elective',
    teacher: '赵教授',
    examDate: null,
    status: 'not_started'
  }
];

// 获取成绩列表
router.get('/', (req, res) => {
  try {
    // 这里应该从token中获取用户ID，暂时使用模拟数据
    const userId = 1;
    
    // 按学期分组
    const scoresBySemester = {};
    scores.forEach(score => {
      if (!scoresBySemester[score.semester]) {
        scoresBySemester[score.semester] = [];
      }
      scoresBySemester[score.semester].push(score);
    });

    // 计算统计信息
    const completedScores = scores.filter(score => score.status === 'completed');
    const totalScore = completedScores.reduce((sum, score) => sum + score.score, 0);
    const averageScore = completedScores.length > 0 ? Math.round(totalScore / completedScores.length) : 0;
    
    // 识别弱科（成绩低于80分）
    const weakSubjects = completedScores.filter(score => score.score < 80);
    
    // 识别优势科目（成绩高于90分）
    const strongSubjects = completedScores.filter(score => score.score >= 90);

    res.json({
      scores,
      scoresBySemester,
      summary: {
        totalCourses: scores.length,
        completedCourses: completedScores.length,
        averageScore,
        weakSubjects,
        strongSubjects
      }
    });
  } catch (error) {
    console.error('获取成绩列表错误:', error);
    res.status(500).json({ error: '获取成绩列表失败' });
  }
});

// 获取指定学期的成绩
router.get('/semester/:semester', (req, res) => {
  try {
    const { semester } = req.params;
    const semesterScores = scores.filter(score => score.semester === semester);
    
    if (semesterScores.length === 0) {
      return res.status(404).json({ error: '该学期没有成绩记录' });
    }

    // 计算学期统计
    const completedScores = semesterScores.filter(score => score.status === 'completed');
    const totalScore = completedScores.reduce((sum, score) => sum + score.score, 0);
    const averageScore = completedScores.length > 0 ? Math.round(totalScore / completedScores.length) : 0;

    res.json({
      semester,
      scores: semesterScores,
      summary: {
        totalCourses: semesterScores.length,
        completedCourses: completedScores.length,
        averageScore
      }
    });
  } catch (error) {
    console.error('获取学期成绩错误:', error);
    res.status(500).json({ error: '获取学期成绩失败' });
  }
});

// 获取成绩趋势
router.get('/trend', (req, res) => {
  try {
    // 按学期计算平均分趋势
    const semesterTrends = [];
    const semesters = [...new Set(scores.map(score => score.semester))].sort();
    
    semesters.forEach(semester => {
      const semesterScores = scores.filter(score => score.semester === semester && score.status === 'completed');
      if (semesterScores.length > 0) {
        const totalScore = semesterScores.reduce((sum, score) => sum + score.score, 0);
        const averageScore = Math.round(totalScore / semesterScores.length);
        semesterTrends.push({
          semester,
          averageScore,
          courseCount: semesterScores.length
        });
      }
    });

    res.json({
      trends: semesterTrends
    });
  } catch (error) {
    console.error('获取成绩趋势错误:', error);
    res.status(500).json({ error: '获取成绩趋势失败' });
  }
});

// 获取弱科分析
router.get('/weak-subjects', (req, res) => {
  try {
    const completedScores = scores.filter(score => score.status === 'completed');
    const weakSubjects = completedScores.filter(score => score.score < 80);
    
    // 按分数排序，找出最需要补强的科目
    const sortedWeakSubjects = weakSubjects.sort((a, b) => a.score - b.score);

    res.json({
      weakSubjects: sortedWeakSubjects,
      count: weakSubjects.length,
      averageWeakScore: weakSubjects.length > 0 
        ? Math.round(weakSubjects.reduce((sum, score) => sum + score.score, 0) / weakSubjects.length)
        : 0
    });
  } catch (error) {
    console.error('获取弱科分析错误:', error);
    res.status(500).json({ error: '获取弱科分析失败' });
  }
});

// 获取优势科目分析
router.get('/strong-subjects', (req, res) => {
  try {
    const completedScores = scores.filter(score => score.status === 'completed');
    const strongSubjects = completedScores.filter(score => score.score >= 90);
    
    // 按分数排序，找出最优秀的科目
    const sortedStrongSubjects = strongSubjects.sort((a, b) => b.score - a.score);

    res.json({
      strongSubjects: sortedStrongSubjects,
      count: strongSubjects.length,
      averageStrongScore: strongSubjects.length > 0 
        ? Math.round(strongSubjects.reduce((sum, score) => sum + score.score, 0) / strongSubjects.length)
        : 0
    });
  } catch (error) {
    console.error('获取优势科目分析错误:', error);
    res.status(500).json({ error: '获取优势科目分析失败' });
  }
});

// 获取成绩分布
router.get('/distribution', (req, res) => {
  try {
    const completedScores = scores.filter(score => score.status === 'completed');
    
    // 按分数段统计分布
    const distribution = {
      '90-100': completedScores.filter(score => score.score >= 90).length,
      '80-89': completedScores.filter(score => score.score >= 80 && score.score < 90).length,
      '70-79': completedScores.filter(score => score.score >= 70 && score.score < 80).length,
      '60-69': completedScores.filter(score => score.score >= 60 && score.score < 70).length,
      '0-59': completedScores.filter(score => score.score < 60).length
    };

    res.json({
      distribution,
      totalCourses: completedScores.length
    });
  } catch (error) {
    console.error('获取成绩分布错误:', error);
    res.status(500).json({ error: '获取成绩分布失败' });
  }
});

module.exports = router; 