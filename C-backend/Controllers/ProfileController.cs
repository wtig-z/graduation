using Microsoft.AspNetCore.Mvc;

namespace CBackend.Controllers
{
	[ApiController]
	[Route("api/profile")]
	public class ProfileController : ControllerBase
	{
		private static UserProfileData Profile = new()
		{
			Major = "计算机科学与技术",
			Grade = "2023",
			Interests = new List<string> { "人工智能", "大数据" },
			Signature = "热爱编程，追求技术卓越",
			CareerGoal = "软件工程师",
			Avatar = "https://via.placeholder.com/150"
		};

		[HttpGet]
		public IActionResult GetProfile() => Ok(new { profile = Profile });

		[HttpPut]
		public IActionResult UpdateProfile([FromBody] UpdateProfileRequest request)
		{
			Profile.Major = request.Major ?? Profile.Major;
			Profile.Grade = request.Grade ?? Profile.Grade;
			Profile.Interests = request.Interests ?? Profile.Interests;
			Profile.Signature = request.Signature ?? Profile.Signature;
			Profile.CareerGoal = request.CareerGoal ?? Profile.CareerGoal;
			Profile.Avatar = request.Avatar ?? Profile.Avatar;
			return Ok(new { message = "资料更新成功", profile = Profile });
		}

		[HttpPost("avatar")]
		public IActionResult UploadAvatar()
		{
			var avatarUrl = "https://via.placeholder.com/150";
			Profile.Avatar = avatarUrl;
			return Ok(new { message = "头像上传成功", avatar = avatarUrl });
		}

		[HttpGet("interests")]
		public IActionResult Interests()
		{
			var tags = new List<string>
			{
				"人工智能","大数据","机器学习","深度学习",
				"计算机视觉","自然语言处理","区块链","云计算",
				"物联网","网络安全","软件工程","算法设计",
				"数据库","操作系统","网络编程","移动开发",
				"前端开发","后端开发","全栈开发","DevOps",
				"创业","科研","竞赛","实习"
			};
			return Ok(new { interests = tags });
		}

		[HttpGet("majors")]
		public IActionResult Majors() => Ok(new
		{
			majors = new List<string>
			{
				"计算机科学与技术","软件工程","人工智能","数据科学与大数据技术",
				"网络工程","信息安全","物联网工程","数字媒体技术",
				"智能科学与技术","空间信息与数字技术"
			}
		});

		[HttpGet("grades")]
		public IActionResult Grades() => Ok(new { grades = new List<string> { "2020", "2021", "2022", "2023", "2024" } });

		public class UpdateProfileRequest
		{
			public string? Major { get; set; }
			public string? Grade { get; set; }
			public List<string>? Interests { get; set; }
			public string? Signature { get; set; }
			public string? CareerGoal { get; set; }
			public string? Avatar { get; set; }
		}

		public class UserProfileData
		{
			public string Major { get; set; } = string.Empty;
			public string Grade { get; set; } = string.Empty;
			public List<string> Interests { get; set; } = new();
			public string Signature { get; set; } = string.Empty;
			public string CareerGoal { get; set; } = string.Empty;
			public string Avatar { get; set; } = string.Empty;
		}
	}
} 