using Microsoft.AspNetCore.Mvc;

namespace CBackend.Controllers
{
	[ApiController]
	[Route("api/admin/courses")]
	public class AdminCoursesController : ControllerBase
	{
		private static readonly List<Course> Courses = new()
		{
			new Course{ Id=1, Name="高等数学A", Type="required", Credits=4, Semester="2023-1", Teacher="张教授", Description="微积分、线性代数基础", Status="online", Category="数学基础", Difficulty="初级", Duration="16周", MaxStudents=200, CurrentStudents=180, Tags=new(){"数学","基础","必修"}, CreatedAt="2023-08-01T00:00:00Z", UpdatedAt="2024-01-20T10:00:00Z", CreatedBy="admin", ApprovedBy="superadmin", ApprovedAt="2023-08-15T00:00:00Z" },
			new Course{ Id=2, Name="程序设计基础", Type="required", Credits=3, Semester="2023-1", Teacher="李教授", Description="C语言程序设计基础", Status="online", Category="编程基础", Difficulty="初级", Duration="16周", MaxStudents=150, CurrentStudents=145, Tags=new(){"编程","C语言","必修"}, CreatedAt="2023-08-01T00:00:00Z", UpdatedAt="2024-01-20T10:00:00Z", CreatedBy="admin", ApprovedBy="superadmin", ApprovedAt="2023-08-15T00:00:00Z" },
			new Course{ Id=3, Name="数据结构", Type="required", Credits=4, Semester="2023-2", Teacher="王教授", Description="数据结构与算法基础", Status="online", Category="算法基础", Difficulty="中级", Duration="16周", MaxStudents=120, CurrentStudents=110, Tags=new(){"数据结构","算法","必修"}, CreatedAt="2023-08-01T00:00:00Z", UpdatedAt="2024-01-20T10:00:00Z", CreatedBy="admin", ApprovedBy="superadmin", ApprovedAt="2023-08-15T00:00:00Z" },
			new Course{ Id=4, Name="人工智能导论", Type="elective", Credits=2, Semester="2023-2", Teacher="陈教授", Description="人工智能基础概念与应用", Status="online", Category="人工智能", Difficulty="中级", Duration="8周", MaxStudents=80, CurrentStudents=75, Tags=new(){"AI","导论","选修"}, CreatedAt="2023-08-01T00:00:00Z", UpdatedAt="2024-01-20T10:00:00Z", CreatedBy="content_manager", ApprovedBy="admin", ApprovedAt="2023-08-20T00:00:00Z" },
			new Course{ Id=5, Name="机器学习", Type="elective", Credits=3, Semester="2024-1", Teacher="刘教授", Description="机器学习算法与实践", Status="draft", Category="人工智能", Difficulty="高级", Duration="16周", MaxStudents=60, CurrentStudents=0, Tags=new(){"机器学习","算法","选修"}, CreatedAt="2024-01-01T00:00:00Z", UpdatedAt="2024-01-20T10:00:00Z", CreatedBy="content_manager", ApprovedBy=null, ApprovedAt=null }
		};

		[HttpGet]
		public IActionResult List([FromQuery] int page = 1, [FromQuery] int limit = 20, [FromQuery] string? status = null, [FromQuery] string? type = null, [FromQuery] string? semester = null, [FromQuery] string? category = null, [FromQuery] string? search = null, [FromQuery] string sortBy = "createdAt", [FromQuery] string sortOrder = "desc")
		{
			IEnumerable<Course> filtered = Courses;
			if (!string.IsNullOrWhiteSpace(status)) filtered = filtered.Where(c => c.Status == status);
			if (!string.IsNullOrWhiteSpace(type)) filtered = filtered.Where(c => c.Type == type);
			if (!string.IsNullOrWhiteSpace(semester)) filtered = filtered.Where(c => c.Semester == semester);
			if (!string.IsNullOrWhiteSpace(category)) filtered = filtered.Where(c => c.Category == category);
			if (!string.IsNullOrWhiteSpace(search))
			{
				var q = search.ToLowerInvariant();
				filtered = filtered.Where(c => c.Name.ToLowerInvariant().Contains(q) || c.Description.ToLowerInvariant().Contains(q) || c.Teacher.ToLowerInvariant().Contains(q) || c.Tags.Any(t => t.ToLowerInvariant().Contains(q)));
			}

			filtered = sortBy switch
			{
				"name" => (sortOrder == "asc" ? filtered.OrderBy(c => c.Name) : filtered.OrderByDescending(c => c.Name)),
				"credits" => (sortOrder == "asc" ? filtered.OrderBy(c => c.Credits) : filtered.OrderByDescending(c => c.Credits)),
				"currentStudents" => (sortOrder == "asc" ? filtered.OrderBy(c => c.CurrentStudents) : filtered.OrderByDescending(c => c.CurrentStudents)),
				"updatedAt" => (sortOrder == "asc" ? filtered.OrderBy(c => c.UpdatedAt) : filtered.OrderByDescending(c => c.UpdatedAt)),
				_ => (sortOrder == "asc" ? filtered.OrderBy(c => c.CreatedAt) : filtered.OrderByDescending(c => c.CreatedAt))
			};

			var total = filtered.Count();
			var pageItems = filtered.Skip((page - 1) * limit).Take(limit).ToList();

			var stats = new
			{
				total,
				online = filtered.Count(c => c.Status == "online"),
				offline = filtered.Count(c => c.Status == "offline"),
				draft = filtered.Count(c => c.Status == "draft"),
				byType = filtered.GroupBy(c => c.Type).ToDictionary(g => g.Key, g => g.Count()),
				byCategory = filtered.GroupBy(c => c.Category).ToDictionary(g => g.Key, g => g.Count()),
				bySemester = filtered.GroupBy(c => c.Semester).ToDictionary(g => g.Key, g => g.Count())
			};

			var result = pageItems.Select(c => new
			{
				id = c.Id,
				name = c.Name,
				type = c.Type,
				credits = c.Credits,
				semester = c.Semester,
				teacher = c.Teacher,
				description = c.Description,
				status = c.Status,
				category = c.Category,
				difficulty = c.Difficulty,
				duration = c.Duration,
				maxStudents = c.MaxStudents,
				currentStudents = c.CurrentStudents,
				tags = c.Tags,
				createdAt = c.CreatedAt,
				updatedAt = c.UpdatedAt,
				createdBy = c.CreatedBy,
				approvedBy = c.ApprovedBy,
				approvedAt = c.ApprovedAt
			});

			return Ok(new { total, page, limit, stats, courses = result });
		}

		[HttpGet("stats/summary")]
		public IActionResult Summary()
		{
			var stats = new
			{
				total = Courses.Count,
				byStatus = new { online = Courses.Count(c => c.Status == "online"), offline = Courses.Count(c => c.Status == "offline"), draft = Courses.Count(c => c.Status == "draft") },
				byType = new { required = Courses.Count(c => c.Type == "required"), elective = Courses.Count(c => c.Type == "elective") },
				byCategory = Courses.GroupBy(c => c.Category).ToDictionary(g => g.Key, g => g.Count()),
				totalStudents = Courses.Sum(c => c.CurrentStudents),
				averageStudents = (int)Math.Round(Courses.Sum(c => c.CurrentStudents) / (double)Math.Max(1, Courses.Count))
			};
			return Ok(stats);
		}

		public class Course
		{
			public int Id { get; set; }
			public string Name { get; set; } = string.Empty;
			public string Type { get; set; } = string.Empty;
			public int Credits { get; set; }
			public string Semester { get; set; } = string.Empty;
			public string Teacher { get; set; } = string.Empty;
			public string Description { get; set; } = string.Empty;
			public string Status { get; set; } = string.Empty;
			public string Category { get; set; } = string.Empty;
			public string Difficulty { get; set; } = string.Empty;
			public string Duration { get; set; } = string.Empty;
			public int MaxStudents { get; set; }
			public int CurrentStudents { get; set; }
			public List<string> Tags { get; set; } = new();
			public string CreatedAt { get; set; } = string.Empty;
			public string UpdatedAt { get; set; } = string.Empty;
			public string CreatedBy { get; set; } = string.Empty;
			public string? ApprovedBy { get; set; }
			public string? ApprovedAt { get; set; }
		}
	}
} 