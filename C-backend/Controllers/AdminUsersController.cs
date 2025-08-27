using Microsoft.AspNetCore.Mvc;

namespace CBackend.Controllers
{
	[ApiController]
	[Route("api/admin/users")]
	public class AdminUsersController : ControllerBase
	{
		private static readonly List<Student> Students = new()
		{
			new Student{ Id=1, Username="student001", Email="student001@university.edu.cn", Profile=new StudentProfile{ Name="张三", StudentId="2023001", Major="计算机科学与技术", Grade="2023", Interests=new(){"人工智能","大数据"}, Signature="热爱编程，追求技术卓越", CareerGoal="软件工程师", Avatar="https://via.placeholder.com/150" }, Status="active", LastActive="2024-01-20T15:30:00Z", RegistrationDate="2023-09-01T00:00:00Z", LoginCount=156, CreatedAt="2023-09-01T00:00:00Z", UpdatedAt="2024-01-20T15:30:00Z" },
			new Student{ Id=2, Username="student002", Email="student002@university.edu.cn", Profile=new StudentProfile{ Name="李四", StudentId="2023002", Major="软件工程", Grade="2023", Interests=new(){"前端开发","UI设计"}, Signature="专注用户体验设计", CareerGoal="UI/UX设计师", Avatar="https://via.placeholder.com/150" }, Status="active", LastActive="2024-01-20T14:20:00Z", RegistrationDate="2023-09-01T00:00:00Z", LoginCount=89, CreatedAt="2023-09-01T00:00:00Z", UpdatedAt="2024-01-20T14:20:00Z" },
			new Student{ Id=3, Username="student003", Email="student003@university.edu.cn", Profile=new StudentProfile{ Name="王五", StudentId="2023003", Major="人工智能", Grade="2023", Interests=new(){"机器学习","深度学习"}, Signature="探索AI的无限可能", CareerGoal="AI研究员", Avatar="https://via.placeholder.com/150" }, Status="locked", LastActive="2024-01-15T10:00:00Z", RegistrationDate="2023-09-01T00:00:00Z", LoginCount=234, CreatedAt="2023-09-01T00:00:00Z", UpdatedAt="2024-01-15T10:00:00Z" }
		};

		[HttpGet]
		public IActionResult List([FromQuery] int page = 1, [FromQuery] int limit = 20, [FromQuery] string? status = null, [FromQuery] string? major = null, [FromQuery] string? grade = null, [FromQuery] string? search = null, [FromQuery] string sortBy = "createdAt", [FromQuery] string sortOrder = "desc")
		{
			IEnumerable<Student> filtered = Students;
			if (!string.IsNullOrWhiteSpace(status)) filtered = filtered.Where(s => s.Status == status);
			if (!string.IsNullOrWhiteSpace(major)) filtered = filtered.Where(s => s.Profile.Major == major);
			if (!string.IsNullOrWhiteSpace(grade)) filtered = filtered.Where(s => s.Profile.Grade == grade);
			if (!string.IsNullOrWhiteSpace(search))
			{
				var q = search.ToLowerInvariant();
				filtered = filtered.Where(s => s.Username.ToLowerInvariant().Contains(q) || s.Profile.Name.ToLowerInvariant().Contains(q) || s.Profile.StudentId.ToLowerInvariant().Contains(q) || s.Email.ToLowerInvariant().Contains(q));
			}

			filtered = sortBy switch
			{
				"username" => (sortOrder == "asc" ? filtered.OrderBy(s => s.Username) : filtered.OrderByDescending(s => s.Username)),
				"registrationDate" => (sortOrder == "asc" ? filtered.OrderBy(s => s.RegistrationDate) : filtered.OrderByDescending(s => s.RegistrationDate)),
				"lastActive" => (sortOrder == "asc" ? filtered.OrderBy(s => s.LastActive) : filtered.OrderByDescending(s => s.LastActive)),
				"loginCount" => (sortOrder == "asc" ? filtered.OrderBy(s => s.LoginCount) : filtered.OrderByDescending(s => s.LoginCount)),
				_ => (sortOrder == "asc" ? filtered.OrderBy(s => s.CreatedAt) : filtered.OrderByDescending(s => s.CreatedAt))
			};

			var total = filtered.Count();
			var pageItems = filtered.Skip((page - 1) * limit).Take(limit).ToList();

			var stats = new
			{
				total,
				active = filtered.Count(s => s.Status == "active"),
				locked = filtered.Count(s => s.Status == "locked"),
				byMajor = filtered.GroupBy(s => s.Profile.Major).ToDictionary(g => g.Key, g => g.Count()),
				byGrade = filtered.GroupBy(s => s.Profile.Grade).ToDictionary(g => g.Key, g => g.Count())
			};

			var result = pageItems.Select(s => new
			{
				id = s.Id,
				username = s.Username,
				email = s.Email,
				profile = new { name = s.Profile.Name, studentId = s.Profile.StudentId, major = s.Profile.Major, grade = s.Profile.Grade, avatar = s.Profile.Avatar },
				status = s.Status,
				lastActive = s.LastActive,
				registrationDate = s.RegistrationDate,
				loginCount = s.LoginCount,
				createdAt = s.CreatedAt
			});

			return Ok(new { total, page, limit, stats, students = result });
		}

		[HttpGet("majors/list")]
		public IActionResult Majors() => Ok(new { majors = Students.Select(s => s.Profile.Major).Distinct().ToList() });

		[HttpGet("grades/list")]
		public IActionResult Grades() => Ok(new { grades = Students.Select(s => s.Profile.Grade).Distinct().ToList() });

		public class Student
		{
			public int Id { get; set; }
			public string Username { get; set; } = string.Empty;
			public string Email { get; set; } = string.Empty;
			public StudentProfile Profile { get; set; } = new();
			public string Status { get; set; } = "active";
			public string LastActive { get; set; } = string.Empty;
			public string RegistrationDate { get; set; } = string.Empty;
			public int LoginCount { get; set; }
			public string CreatedAt { get; set; } = string.Empty;
			public string UpdatedAt { get; set; } = string.Empty;
		}
		public class StudentProfile
		{
			public string Name { get; set; } = string.Empty;
			public string StudentId { get; set; } = string.Empty;
			public string Major { get; set; } = string.Empty;
			public string Grade { get; set; } = string.Empty;
			public List<string> Interests { get; set; } = new();
			public string Signature { get; set; } = string.Empty;
			public string CareerGoal { get; set; } = string.Empty;
			public string Avatar { get; set; } = string.Empty;
		}
	}
} 