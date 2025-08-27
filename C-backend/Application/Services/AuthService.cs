using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using CBackend.Application.Interfaces;
using CBackend.Common;
using CBackend.Domain;
using Microsoft.IdentityModel.Tokens;

namespace CBackend.Application.Services
{
	public class AuthService : IAuthService
	{
		private static readonly List<AppUser> Users = new()
		{
			new AppUser
			{
				Id = 1,
				Username = "student001",
				PasswordHash = BCrypt.Net.BCrypt.HashPassword("password"),
				Email = "student001@university.edu.cn",
				Role = "student",
				Profile = new UserProfile { Major="计算机科学与技术", Grade="2023", Interests=new(){"人工智能","大数据"}, Signature="热爱编程，追求技术卓越" }
			}
		};

		private static readonly List<Admin> Admins = new()
		{
			new Admin{ Id=1, Username="superadmin", PasswordHash=BCrypt.Net.BCrypt.HashPassword("password"), Email="admin@smart-campus.com", Roles=new(){"super_admin"}, Status="active", LastLogin=null, CreatedAt=DateTime.UtcNow.AddDays(-20).ToString("o"), UpdatedAt=DateTime.UtcNow.ToString("o") },
			new Admin{ Id=2, Username="admin", PasswordHash=BCrypt.Net.BCrypt.HashPassword("password"), Email="admin2@smart-campus.com", Roles=new(){"admin"}, Status="active", LastLogin=null, CreatedAt=DateTime.UtcNow.AddDays(-20).ToString("o"), UpdatedAt=DateTime.UtcNow.ToString("o") }
		};

		public Result<(string token, AppUser user)> LoginUser(string username, string password)
		{
			var user = Users.FirstOrDefault(u => u.Username == username);
			if (user is null || !BCrypt.Net.BCrypt.Verify(password, user.PasswordHash))
				return Result<(string, AppUser)>.Fail("用户名或密码错误");
			var token = GenerateToken(new List<Claim>
			{
				new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
				new Claim(ClaimTypes.Name, user.Username),
				new Claim(ClaimTypes.Role, user.Role)
			});
			return Result<(string, AppUser)>.Ok((token, user));
		}

		public Result<(string token, Admin admin)> LoginAdmin(string username, string password)
		{
			var admin = Admins.FirstOrDefault(a => a.Username == username);
			if (admin is null || admin.Status != "active" || !BCrypt.Net.BCrypt.Verify(password, admin.PasswordHash))
				return Result<(string, Admin)>.Fail("用户名或密码错误");
			admin.LastLogin = DateTime.UtcNow.ToString("o");
			var token = GenerateToken(new List<Claim>
			{
				new Claim("adminId", admin.Id.ToString()),
				new Claim("username", admin.Username),
				new Claim("roles", string.Join(',', admin.Roles))
			});
			return Result<(string, Admin)>.Ok((token, admin));
		}

		private string GenerateToken(List<Claim> claims)
		{
			var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(Environment.GetEnvironmentVariable("JWT_SECRET") ?? "your-super-secret-jwt-key-please-change"));
			var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);
			var token = new JwtSecurityToken(claims: claims, expires: DateTime.UtcNow.AddHours(24), signingCredentials: creds);
			return new JwtSecurityTokenHandler().WriteToken(token);
		}
	}
} 