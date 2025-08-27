using Microsoft.AspNetCore.Mvc;

namespace CBackend.Controllers
{
	[ApiController]
	[Route("api/courses")]
	public class CoursesController : ControllerBase
	{
		private static readonly List<Course> Courses = new()
		{
			new Course{ Id=1, Name="高等数学A", Type="required", Credits=4, Semester="2023-1", Score=85, Status="completed", Teacher="张教授", Description="微积分、线性代数基础" },
			new Course{ Id=2, Name="程序设计基础", Type="required", Credits=3, Semester="2023-1", Score=92, Status="completed", Teacher="李教授", Description="C语言程序设计基础" },
			new Course{ Id=3, Name="数据结构", Type="required", Credits=4, Semester="2023-2", Score=88, Status="completed", Teacher="王教授", Description="数据结构与算法基础" },
			new Course{ Id=4, Name="人工智能导论", Type="elective", Credits=2, Semester="2023-2", Score=95, Status="completed", Teacher="陈教授", Description="人工智能基础概念与应用" },
			new Course{ Id=5, Name="机器学习", Type="elective", Credits=3, Semester="2024-1", Score=null, Status="in_progress", Teacher="刘教授", Description="机器学习算法与实践" },
			new Course{ Id=6, Name="深度学习", Type="elective", Credits=3, Semester="2024-1", Score=null, Status="not_started", Teacher="赵教授", Description="深度学习理论与实践" }
		};

		[HttpGet]
		public IActionResult Get()
		{
			var coursesBySemester = Courses.GroupBy(c => c.Semester).ToDictionary(g => g.Key, g => g.ToList());
			var totalCredits = Courses.Sum(c => c.Credits);
			var completedCredits = Courses.Where(c => c.Status == "completed").Sum(c => c.Credits);
			var requiredCredits = Courses.Where(c => c.Type == "required").Sum(c => c.Credits);
			var electiveCredits = Courses.Where(c => c.Type == "elective").Sum(c => c.Credits);
			var requiredCourses = Courses.Where(c => c.Type == "required").ToList();
			var electiveCourses = Courses.Where(c => c.Type == "elective").ToList();
			return Ok(new
			{
				courses = Courses,
				coursesBySemester,
				summary = new
				{
					totalCredits,
					completedCredits,
					requiredCredits,
					electiveCredits,
					requiredCourses,
					electiveCourses
				}
			});
		}

		[HttpGet("semester/{semester}")]
		public IActionResult BySemester(string semester)
		{
			var list = Courses.Where(c => c.Semester == semester).ToList();
			if (list.Count == 0) return NotFound(new { error = "该学期没有课程记录" });
			return Ok(new { semester, courses = list });
		}

		[HttpGet("type/{type}")]
		public IActionResult ByType(string type)
		{
			if (type != "required" && type != "elective") return BadRequest(new { error = "课程类型无效" });
			var list = Courses.Where(c => c.Type == type).ToList();
			return Ok(new { type, courses = list });
		}

		[HttpGet("{id:int}")]
		public IActionResult Detail(int id)
		{
			var course = Courses.FirstOrDefault(c => c.Id == id);
			if (course is null) return NotFound(new { error = "课程不存在" });
			return Ok(new { course });
		}

		[HttpGet("summary/credits")]
		public IActionResult Credits()
		{
			var totalCredits = Courses.Sum(c => c.Credits);
			var completedCredits = Courses.Where(c => c.Status == "completed").Sum(c => c.Credits);
			var requiredCredits = Courses.Where(c => c.Type == "required").Sum(c => c.Credits);
			var electiveCredits = Courses.Where(c => c.Type == "elective").Sum(c => c.Credits);
			var completionRate = totalCredits == 0 ? 0 : (int)Math.Round(completedCredits * 100.0 / totalCredits);
			return Ok(new { totalCredits, completedCredits, requiredCredits, electiveCredits, completionRate });
		}

		public class Course
		{
			public int Id { get; set; }
			public string Name { get; set; } = string.Empty;
			public string Type { get; set; } = string.Empty;
			public int Credits { get; set; }
			public string Semester { get; set; } = string.Empty;
			public int? Score { get; set; }
			public string Status { get; set; } = string.Empty;
			public string Teacher { get; set; } = string.Empty;
			public string Description { get; set; } = string.Empty;
		}
	}
} 