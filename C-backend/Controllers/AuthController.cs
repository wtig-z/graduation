using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;

using CBackend.Application.Interfaces;
using CBackend.Common;
using CBackend.Domain;

namespace CBackend.Controllers
{
	[ApiController]
	[Route("api/auth")]
	public class AuthController : ControllerBase
	{
		private readonly IAuthService _authService;
		public AuthController(IAuthService authService) { _authService = authService; }

		private static readonly List<CBackend.Domain.AppUser> Users = new()
		{
			new CBackend.Domain.AppUser
			{
				Id = 1,
				Username = "student001",
				PasswordHash = BCrypt.Net.BCrypt.HashPassword("password"),
				Email = "student001@university.edu.cn",
				Role = "student",
				Profile = new CBackend.Domain.UserProfile
				{
					Major = "计算机科学与技术",
					Grade = "2023",
					Interests = new List<string> { "人工智能", "大数据" },
					Signature = "热爱编程，追求技术卓越"
				}
			}
		};

		[HttpPost("login")]
		public IActionResult Login([FromBody] LoginRequest request)
		{
			if (string.IsNullOrWhiteSpace(request.Username) || string.IsNullOrWhiteSpace(request.Password))
				return BadRequest(new { error = "用户名或密码错误" });
			var res = _authService.LoginUser(request.Username, request.Password);
			if (!res.Success) return Unauthorized(new { error = res.Error ?? "用户名或密码错误" });
			var data = res.Data;
			var token = data.token;
			var user = data.user;
			return Ok(new { token, user = new { id = user.Id, username = user.Username, email = user.Email, role = user.Role, profile = user.Profile } });
		}

		[HttpPost("register")]
		public IActionResult Register([FromBody] RegisterRequest request)
		{
			if (Users.Any(u => u.Username == request.Username))
				return BadRequest(new { error = "用户名已存在" });
			if (Users.Any(u => u.Email == request.Email))
				return BadRequest(new { error = "邮箱已被注册" });

			var newUser = new AppUser
			{
				Id = Users.Count + 1,
				Username = request.Username,
				PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.Password),
				Email = request.Email,
				Role = "student",
				Profile = new UserProfile
				{
					Major = request.Major,
					Grade = request.Grade,
					Interests = new List<string>(),
					Signature = string.Empty
				}
			};
			Users.Add(newUser);

			var token = GenerateJwtToken(newUser);
			return Created(string.Empty, new
			{
				token,
				user = new
				{
					id = newUser.Id,
					username = newUser.Username,
					email = newUser.Email,
					role = newUser.Role,
					profile = newUser.Profile
				}
			});
		}

		[HttpGet("verify")]
		public IActionResult Verify()
		{
			var token = Request.Headers["Authorization"].ToString().Split(' ').LastOrDefault();
			if (string.IsNullOrWhiteSpace(token))
				return Unauthorized(new { error = "未提供token" });

			try
			{
				var handler = new JwtSecurityTokenHandler();
				var jwt = handler.ReadJwtToken(token);
				var userIdClaim = jwt.Claims.FirstOrDefault(c => c.Type == ClaimTypes.NameIdentifier)?.Value;
				if (userIdClaim == null) return Unauthorized(new { error = "token无效" });
				var userId = int.Parse(userIdClaim);
				var user = Users.FirstOrDefault(u => u.Id == userId);
				if (user is null) return Unauthorized(new { error = "用户不存在" });

				return Ok(new
				{
					user = new
					{
						id = user.Id,
						username = user.Username,
						email = user.Email,
						role = user.Role,
						profile = user.Profile
					}
				});
			}
			catch
			{
				return Unauthorized(new { error = "token无效" });
			}
		}

		private string GenerateJwtToken(CBackend.Domain.AppUser user)
		{
			var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(Environment.GetEnvironmentVariable("JWT_SECRET") ?? "your-super-secret-jwt-key-please-change"));
			var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);
			var claims = new List<Claim>
			{
				new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
				new Claim(ClaimTypes.Name, user.Username),
				new Claim(ClaimTypes.Role, user.Role)
			};
			var token = new JwtSecurityToken(
				claims: claims,
				expires: DateTime.UtcNow.AddHours(24),
				signingCredentials: creds
			);
			return new JwtSecurityTokenHandler().WriteToken(token);
		}

		public class LoginRequest
		{
			public string Username { get; set; } = string.Empty;
			public string Password { get; set; } = string.Empty;
		}

		public class RegisterRequest
		{
			public string Username { get; set; } = string.Empty;
			public string Password { get; set; } = string.Empty;
			public string Email { get; set; } = string.Empty;
			public string Major { get; set; } = string.Empty;
			public string Grade { get; set; } = string.Empty;
		}

	}
} 