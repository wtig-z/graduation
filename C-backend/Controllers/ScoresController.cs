using Microsoft.AspNetCore.Mvc;

namespace CBackend.Controllers
{
	[ApiController]
	[Route("api/scores")]
	public class ScoresController : ControllerBase
	{
		private static readonly List<Score> Scores = new()
		{
			new Score{ Id=1, CourseId=1, CourseName="高等数学A", Semester="2023-1", ScoreValue=85, Credit=4, Type="required", Teacher="张教授", ExamDate="2023-12-20", Status="completed" },
			new Score{ Id=2, CourseId=2, CourseName="程序设计基础", Semester="2023-1", ScoreValue=92, Credit=3, Type="required", Teacher="李教授", ExamDate="2023-12-25", Status="completed" },
			new Score{ Id=3, CourseId=3, CourseName="数据结构", Semester="2023-2", ScoreValue=88, Credit=4, Type="required", Teacher="王教授", ExamDate="2024-06-15", Status="completed" },
			new Score{ Id=4, CourseId=4, CourseName="人工智能导论", Semester="2023-2", ScoreValue=95, Credit=2, Type="elective", Teacher="陈教授", ExamDate="2024-06-20", Status="completed" },
			new Score{ Id=5, CourseId=5, CourseName="机器学习", Semester="2024-1", ScoreValue=null, Credit=3, Type="elective", Teacher="刘教授", ExamDate=null, Status="in_progress" },
			new Score{ Id=6, CourseId=6, CourseName="深度学习", Semester="2024-1", ScoreValue=null, Credit=3, Type="elective", Teacher="赵教授", ExamDate=null, Status="not_started" }
		};

		[HttpGet]
		public IActionResult List()
		{
			var scoresBySemester = Scores.GroupBy(s => s.Semester).ToDictionary(g => g.Key, g => g.ToList());
			var completed = Scores.Where(s => s.Status == "completed").ToList();
			var totalScore = completed.Sum(s => s.ScoreValue ?? 0);
			var averageScore = completed.Count > 0 ? (int)Math.Round(totalScore * 1.0 / completed.Count) : 0;
			var weakSubjects = completed.Where(s => (s.ScoreValue ?? 0) < 80).ToList();
			var strongSubjects = completed.Where(s => (s.ScoreValue ?? 0) >= 90).ToList();
			return Ok(new
			{
				scores = Scores,
				scoresBySemester,
				summary = new
				{
					totalCourses = Scores.Count,
					completedCourses = completed.Count,
					averageScore,
					weakSubjects,
					strongSubjects
				}
			});
		}

		[HttpGet("semester/{semester}")]
		public IActionResult BySemester(string semester)
		{
			var list = Scores.Where(s => s.Semester == semester).ToList();
			if (list.Count == 0) return NotFound(new { error = "该学期没有成绩记录" });
			var completed = list.Where(s => s.Status == "completed").ToList();
			var totalScore = completed.Sum(s => s.ScoreValue ?? 0);
			var averageScore = completed.Count > 0 ? (int)Math.Round(totalScore * 1.0 / completed.Count) : 0;
			return Ok(new { semester, scores = list, summary = new { totalCourses = list.Count, completedCourses = completed.Count, averageScore } });
		}

		[HttpGet("trend")]
		public IActionResult Trend()
		{
			var semesters = Scores.Select(s => s.Semester).Distinct().OrderBy(x => x).ToList();
			var trends = new List<object>();
			foreach (var sem in semesters)
			{
				var list = Scores.Where(s => s.Semester == sem && s.Status == "completed").ToList();
				if (list.Count > 0)
				{
					var total = list.Sum(s => s.ScoreValue ?? 0);
					var avg = (int)Math.Round(total * 1.0 / list.Count);
					trends.Add(new { semester = sem, averageScore = avg, courseCount = list.Count });
				}
			}
			return Ok(new { trends });
		}

		[HttpGet("weak-subjects")]
		public IActionResult WeakSubjects()
		{
			var completed = Scores.Where(s => s.Status == "completed").ToList();
			var weak = completed.Where(s => (s.ScoreValue ?? 0) < 80).OrderBy(s => s.ScoreValue).ToList();
			var avg = weak.Count > 0 ? (int)Math.Round(weak.Sum(s => s.ScoreValue ?? 0) * 1.0 / weak.Count) : 0;
			return Ok(new { weakSubjects = weak, count = weak.Count, averageWeakScore = avg });
		}

		[HttpGet("strong-subjects")]
		public IActionResult StrongSubjects()
		{
			var completed = Scores.Where(s => s.Status == "completed").ToList();
			var strong = completed.Where(s => (s.ScoreValue ?? 0) >= 90).OrderByDescending(s => s.ScoreValue).ToList();
			var avg = strong.Count > 0 ? (int)Math.Round(strong.Sum(s => s.ScoreValue ?? 0) * 1.0 / strong.Count) : 0;
			return Ok(new { strongSubjects = strong, count = strong.Count, averageStrongScore = avg });
		}

		[HttpGet("distribution")]
		public IActionResult Distribution()
		{
			var completed = Scores.Where(s => s.Status == "completed").ToList();
			var distribution = new Dictionary<string, int>
			{
				["90-100"] = completed.Count(s => (s.ScoreValue ?? 0) >= 90),
				["80-89"] = completed.Count(s => (s.ScoreValue ?? 0) >= 80 && (s.ScoreValue ?? 0) < 90),
				["70-79"] = completed.Count(s => (s.ScoreValue ?? 0) >= 70 && (s.ScoreValue ?? 0) < 80),
				["60-69"] = completed.Count(s => (s.ScoreValue ?? 0) >= 60 && (s.ScoreValue ?? 0) < 70),
				["0-59"] = completed.Count(s => (s.ScoreValue ?? 0) < 60)
			};
			return Ok(new { distribution, totalCourses = completed.Count });
		}

		public class Score
		{
			public int Id { get; set; }
			public int CourseId { get; set; }
			public string CourseName { get; set; } = string.Empty;
			public string Semester { get; set; } = string.Empty;
			public int? ScoreValue { get; set; }
			public int Credit { get; set; }
			public string Type { get; set; } = string.Empty;
			public string Teacher { get; set; } = string.Empty;
			public string? ExamDate { get; set; }
			public string Status { get; set; } = string.Empty;
		}
	}
} 