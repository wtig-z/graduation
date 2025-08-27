using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;

using CBackend.Application.Interfaces;
using CBackend.Application.Services;
using CBackend.Common;
using CBackend.Domain;

namespace CBackend.Controllers
{
	[ApiController]
	[Route("api/admin")]
	public class AdminController : ControllerBase
	{
		private readonly IAuthService _authService;
		public AdminController(IAuthService authService) { _authService = authService; }

		private static readonly List<AdminUser> AdminUsers = new()
		{
			new AdminUser{ Id=1, Username="superadmin", PasswordHash=BCrypt.Net.BCrypt.HashPassword("password"), Email="admin@smart-campus.com", Roles=new(){"super_admin"}, Status="active", LastLogin=DateTime.UtcNow.AddDays(-1).ToString("o"), CreatedAt=DateTime.UtcNow.AddDays(-20).ToString("o"), UpdatedAt=DateTime.UtcNow.AddDays(-1).ToString("o") },
			new AdminUser{ Id=2, Username="admin", PasswordHash=BCrypt.Net.BCrypt.HashPassword("password"), Email="admin2@smart-campus.com", Roles=new(){"admin"}, Status="active", LastLogin=DateTime.UtcNow.AddDays(-2).ToString("o"), CreatedAt=DateTime.UtcNow.AddDays(-20).ToString("o"), UpdatedAt=DateTime.UtcNow.AddDays(-2).ToString("o") }
		};

		private static readonly List<Role> Roles = new()
		{
			new Role{ Id=1, Name="super_admin", DisplayName="超级管理员", Permissions=new(){"*"}, Remark="拥有所有权限", CreatedAt=DateTime.UtcNow.AddDays(-30).ToString("o") },
			new Role{ Id=2, Name="admin", DisplayName="系统管理员", Permissions=new(){"user:read","user:write","user:delete","course:read","course:write","course:delete","recommendation:read","recommendation:write","recommendation:delete","plan:read","plan:write","plan:delete","report:read","log:read"}, Remark="管理大部分基础数据", CreatedAt=DateTime.UtcNow.AddDays(-30).ToString("o") },
			new Role{ Id=3, Name="content_manager", DisplayName="内容编辑", Permissions=new(){"course:read","course:write","recommendation:read","recommendation:write","plan:read","plan:write"}, Remark="管理推荐资源、课程、标签", CreatedAt=DateTime.UtcNow.AddDays(-30).ToString("o") },
			new Role{ Id=4, Name="analyst", DisplayName="数据分析员", Permissions=new(){"report:read","log:read"}, Remark="只读报表、导出", CreatedAt=DateTime.UtcNow.AddDays(-30).ToString("o") }
		};

		private static readonly List<OperationLog> OperationLogs = new()
		{
			new OperationLog{ Id=1, AdminId=1, AdminUsername="superadmin", Module="user", Action="create", TargetId=100, Content=new { username="student001", email="student001@university.edu.cn" }, Ip="127.0.0.1", CreatedAt=DateTime.UtcNow.AddDays(-1).ToString("o") }
		};

		[HttpPost("auth/login")]
		public IActionResult Login([FromBody] AdminLoginRequest request)
		{
			var res = _authService.LoginAdmin(request.Username, request.Password);
			if (!res.Success) return Unauthorized(new { error = res.Error ?? "用户名或密码错误" });
			var data = res.Data;
			var token = data.token;
			var admin = data.admin;
			LogOperation(new AdminUser{ Id=admin.Id, Username=admin.Username }, "auth", "login", null, new { ip = HttpContext.Connection.RemoteIpAddress?.ToString() }, HttpContext.Connection.RemoteIpAddress?.ToString());
			return Ok(new { token, admin = new { id = admin.Id, username = admin.Username, email = admin.Email, roles = admin.Roles, lastLogin = admin.LastLogin } });
		}

		[HttpPost("auth/logout")]
		public IActionResult Logout()
		{
			var admin = GetAdminFromToken();
			if (admin != null)
			{
				LogOperation(admin, "auth", "logout", null, new { }, HttpContext.Connection.RemoteIpAddress?.ToString());
			}
			return Ok(new { message = "登出成功" });
		}

		[HttpGet("auth/profile")]
		public IActionResult Profile()
		{
			var admin = GetAdminFromToken();
			if (admin is null) return Unauthorized(new { error = "未提供token或token无效" });
			var roleDetails = Roles.Where(r => admin.Roles.Contains(r.Name)).ToList();
			return Ok(new { admin = new { id = admin.Id, username = admin.Username, email = admin.Email, roles = admin.Roles, roleDetails, lastLogin = admin.LastLogin, createdAt = admin.CreatedAt } });
		}

		[HttpGet("roles")]
		public IActionResult GetRoles() => Ok(new { roles = Roles.Select(r => new { id = r.Id, name = r.Name, displayName = r.DisplayName, permissions = r.Permissions, remark = r.Remark, createdAt = r.CreatedAt }) });

		[HttpGet("admins")]
		public IActionResult GetAdmins([FromQuery] int page = 1, [FromQuery] int limit = 20, [FromQuery] string? status = null, [FromQuery] string? role = null)
		{
			IEnumerable<AdminUser> filtered = AdminUsers;
			if (!string.IsNullOrWhiteSpace(status)) filtered = filtered.Where(a => a.Status == status);
			if (!string.IsNullOrWhiteSpace(role)) filtered = filtered.Where(a => a.Roles.Contains(role));
			var total = filtered.Count();
			var list = filtered.Skip((page - 1) * limit).Take(limit).Select(a => new { id = a.Id, username = a.Username, email = a.Email, roles = a.Roles, status = a.Status, lastLogin = a.LastLogin, createdAt = a.CreatedAt }).ToList();
			return Ok(new { total, page, limit, admins = list });
		}

		[HttpPost("admins")]
		public IActionResult CreateAdmin([FromBody] CreateAdminRequest req)
		{
			if (string.IsNullOrWhiteSpace(req.Username) || string.IsNullOrWhiteSpace(req.Password) || string.IsNullOrWhiteSpace(req.Email) || req.Roles is null || req.Roles.Count == 0)
				return BadRequest(new { error = "缺少必要参数" });
			if (AdminUsers.Any(u => u.Username == req.Username)) return BadRequest(new { error = "用户名已存在" });
			if (AdminUsers.Any(u => u.Email == req.Email)) return BadRequest(new { error = "邮箱已被注册" });
			var creator = GetAdminFromToken();
			var newAdmin = new AdminUser
			{
				Id = AdminUsers.Count + 1,
				Username = req.Username,
				PasswordHash = BCrypt.Net.BCrypt.HashPassword(req.Password),
				Email = req.Email,
				Roles = req.Roles,
				Status = "active",
				LastLogin = null,
				CreatedAt = DateTime.UtcNow.ToString("o"),
				UpdatedAt = DateTime.UtcNow.ToString("o")
			};
			AdminUsers.Add(newAdmin);
			if (creator != null) LogOperation(creator, "admin", "create", newAdmin.Id, new { req.Username, req.Email, roles = req.Roles }, HttpContext.Connection.RemoteIpAddress?.ToString());
			return Created(string.Empty, new { message = "管理员创建成功", admin = new { id = newAdmin.Id, username = newAdmin.Username, email = newAdmin.Email, roles = newAdmin.Roles, status = newAdmin.Status, createdAt = newAdmin.CreatedAt } });
		}

		[HttpPut("admins/{id:int}/status")]
		public IActionResult UpdateAdminStatus(int id, [FromBody] UpdateAdminStatusRequest req)
		{
			if (req.Status != "active" && req.Status != "inactive") return BadRequest(new { error = "状态值无效" });
			var idx = AdminUsers.FindIndex(u => u.Id == id);
			if (idx == -1) return NotFound(new { error = "管理员不存在" });
			var actor = GetAdminFromToken();
			if (actor != null && actor.Id == id) return BadRequest(new { error = "不能修改自己的状态" });
			AdminUsers[idx].Status = req.Status;
			AdminUsers[idx].UpdatedAt = DateTime.UtcNow.ToString("o");
			if (actor != null) LogOperation(actor, "admin", "update_status", id, new { req.Status }, HttpContext.Connection.RemoteIpAddress?.ToString());
			return Ok(new { message = "状态更新成功", admin = new { id = AdminUsers[idx].Id, username = AdminUsers[idx].Username, status = AdminUsers[idx].Status } });
		}

		[HttpGet("dashboard/overview")]
		public IActionResult Overview() => Ok(new
		{
			today = new { newUsers = 25, activeUsers = 1200, newPlans = 45, recommendationClicks = 890 },
			thisWeek = new { newUsers = 180, activeUsers = 8500, newPlans = 320, recommendationClicks = 6200 },
			thisMonth = new { newUsers = 750, activeUsers = 35000, newPlans = 1280, recommendationClicks = 25000 },
			metrics = new { averageCompletionRate = 78.5, weakSubjectRate = 23.2, apiCallCount = 125000, errorRate = 0.8 }
		});

		[HttpGet("dashboard/monitoring")]
		public IActionResult Monitoring() => Ok(new
		{
			apiMetrics = new { qps = 45.2, responseTime = new { p50 = 120, p90 = 350, p99 = 800 } },
			serviceHealth = new { redis = "healthy", database = "healthy", api = "healthy" },
			alerts = new object[] { new { id = 1, type = "warning", message = "API响应时间超过阈值", timestamp = DateTime.UtcNow.ToString("o") } }
		});

		[HttpGet("logs")]
		public IActionResult Logs([FromQuery] int page = 1, [FromQuery] int limit = 20, [FromQuery] string? module = null, [FromQuery] string? action = null, [FromQuery] int? adminId = null, [FromQuery] string? startDate = null, [FromQuery] string? endDate = null)
		{
			IEnumerable<OperationLog> filtered = OperationLogs;
			if (!string.IsNullOrWhiteSpace(module)) filtered = filtered.Where(l => l.Module == module);
			if (!string.IsNullOrWhiteSpace(action)) filtered = filtered.Where(l => l.Action == action);
			if (adminId.HasValue) filtered = filtered.Where(l => l.AdminId == adminId.Value);
			if (!string.IsNullOrWhiteSpace(startDate)) filtered = filtered.Where(l => string.Compare(l.CreatedAt, startDate, StringComparison.Ordinal) >= 0);
			if (!string.IsNullOrWhiteSpace(endDate)) filtered = filtered.Where(l => string.Compare(l.CreatedAt, endDate, StringComparison.Ordinal) <= 0);
			filtered = filtered.OrderByDescending(l => DateTime.Parse(l.CreatedAt));
			var total = filtered.Count();
			var list = filtered.Skip((page - 1) * limit).Take(limit).ToList();
			return Ok(new { total, page, limit, logs = list });
		}

		[HttpGet("logs/stats")]
		public IActionResult LogStats([FromQuery] string? startDate = null, [FromQuery] string? endDate = null)
		{
			IEnumerable<OperationLog> filtered = OperationLogs;
			if (!string.IsNullOrWhiteSpace(startDate)) filtered = filtered.Where(l => string.Compare(l.CreatedAt, startDate, StringComparison.Ordinal) >= 0);
			if (!string.IsNullOrWhiteSpace(endDate)) filtered = filtered.Where(l => string.Compare(l.CreatedAt, endDate, StringComparison.Ordinal) <= 0);
			var moduleStats = filtered.GroupBy(l => l.Module).ToDictionary(g => g.Key, g => g.Count());
			var actionStats = filtered.GroupBy(l => l.Action).ToDictionary(g => g.Key, g => g.Count());
			var adminStats = filtered.GroupBy(l => l.AdminUsername).ToDictionary(g => g.Key, g => g.Count());
			return Ok(new { total = filtered.Count(), moduleStats, actionStats, adminStats });
		}

		private string GenerateAdminToken(AdminUser admin)
		{
			var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(Environment.GetEnvironmentVariable("JWT_SECRET") ?? "your-super-secret-jwt-key-please-change"));
			var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);
			var claims = new List<Claim>
			{
				new Claim("adminId", admin.Id.ToString()),
				new Claim("username", admin.Username),
				new Claim("roles", string.Join(',', admin.Roles))
			};
			var token = new JwtSecurityToken(claims: claims, expires: DateTime.UtcNow.AddHours(24), signingCredentials: creds);
			return new JwtSecurityTokenHandler().WriteToken(token);
		}

		private AdminUser? GetAdminFromToken()
		{
			var header = Request.Headers["Authorization"].ToString();
			if (string.IsNullOrWhiteSpace(header)) return null;
			var token = header.Split(' ').LastOrDefault();
			if (string.IsNullOrWhiteSpace(token)) return null;
			try
			{
				var handler = new JwtSecurityTokenHandler();
				var jwt = handler.ReadJwtToken(token);
				var id = jwt.Claims.FirstOrDefault(c => c.Type == "adminId")?.Value;
				if (id == null) return null;
				var adminId = int.Parse(id);
				return AdminUsers.FirstOrDefault(a => a.Id == adminId);
			}
			catch { return null; }
		}

		private void LogOperation(AdminUser admin, string module, string action, int? targetId, object content, string? ip)
		{
			OperationLogs.Add(new OperationLog
			{
				Id = OperationLogs.Count + 1,
				AdminId = admin.Id,
				AdminUsername = admin.Username,
				Module = module,
				Action = action,
				TargetId = targetId,
				Content = content,
				Ip = ip ?? "unknown",
				CreatedAt = DateTime.UtcNow.ToString("o")
			});
		}

		public class AdminLoginRequest { public string Username { get; set; } = string.Empty; public string Password { get; set; } = string.Empty; }
		public class CreateAdminRequest { public string Username { get; set; } = string.Empty; public string Password { get; set; } = string.Empty; public string Email { get; set; } = string.Empty; public List<string> Roles { get; set; } = new(); }
		public class UpdateAdminStatusRequest { public string Status { get; set; } = string.Empty; }

		public class AdminUser
		{
			public int Id { get; set; }
			public string Username { get; set; } = string.Empty;
			public string PasswordHash { get; set; } = string.Empty;
			public string Email { get; set; } = string.Empty;
			public List<string> Roles { get; set; } = new();
			public string Status { get; set; } = "active";
			public string? LastLogin { get; set; }
			public string CreatedAt { get; set; } = DateTime.UtcNow.ToString("o");
			public string UpdatedAt { get; set; } = DateTime.UtcNow.ToString("o");
		}
		public class Role
		{
			public int Id { get; set; }
			public string Name { get; set; } = string.Empty;
			public string DisplayName { get; set; } = string.Empty;
			public List<string> Permissions { get; set; } = new();
			public string Remark { get; set; } = string.Empty;
			public string CreatedAt { get; set; } = DateTime.UtcNow.ToString("o");
		}
		public class OperationLog
		{
			public int Id { get; set; }
			public int AdminId { get; set; }
			public string AdminUsername { get; set; } = string.Empty;
			public string Module { get; set; } = string.Empty;
			public string Action { get; set; } = string.Empty;
			public int? TargetId { get; set; }
			public object Content { get; set; } = new { };
			public string Ip { get; set; } = string.Empty;
			public string CreatedAt { get; set; } = DateTime.UtcNow.ToString("o");
		}
	}
} 