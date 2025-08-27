using Microsoft.AspNetCore.Mvc;

namespace CBackend.Controllers
{
	[ApiController]
	[Route("api/recommendations")]
	public class RecommendationsController : ControllerBase
	{
		private static readonly Dictionary<string, List<Recommendation>> Data = new()
		{
			["required"] = new List<Recommendation>
			{
				new Recommendation{ Id=1, Type="required", Title="高等数学A", Description="微积分、线性代数基础，计算机专业必修课程", Reason="根据你的专业要求，这是计算机专业的核心基础课程", Objectives="掌握微积分和线性代数的基本概念和计算方法", Duration="16周", Difficulty="初级", Tags=new(){"数学","基础","必修"}, Image="https://via.placeholder.com/300x200/4CAF50/FFFFFF?text=高等数学", Rating=4.5, Students=120, Credits=4, Teacher="张教授", Semester="2024-1" },
				new Recommendation{ Id=2, Type="required", Title="程序设计基础", Description="C语言程序设计基础，培养编程思维", Reason="作为计算机专业学生，编程能力是必备技能", Objectives="掌握C语言语法，培养结构化编程思维", Duration="16周", Difficulty="初级", Tags=new(){"编程","C语言","必修"}, Image="https://via.placeholder.com/300x200/2196F3/FFFFFF?text=程序设计", Rating=4.8, Students=150, Credits=3, Teacher="李教授", Semester="2024-1" }
			},
			["weak"] = new List<Recommendation>
			{
				new Recommendation{ Id=3, Type="weak", Title="高等数学强化班", Description="针对数学基础薄弱学生的专项辅导课程", Reason="根据你的成绩分析，数学需要重点加强", Objectives="巩固数学基础，提高解题能力", Duration="8周", Difficulty="初级", Tags=new(){"数学","强化","辅导"}, Image="https://via.placeholder.com/300x200/FF9800/FFFFFF?text=数学强化", Rating=4.6, Students=45, Credits=2, Teacher="张教授", Semester="2024-1" },
				new Recommendation{ Id=4, Type="weak", Title="数据结构难点解析", Description="深入讲解数据结构中的难点概念和解题技巧", Reason="数据结构是你的薄弱环节，需要专项突破", Objectives="掌握数据结构核心概念，提高算法思维", Duration="2小时30分钟", Difficulty="中级", Tags=new(){"数据结构","难点","视频"}, Image="https://via.placeholder.com/300x200/9C27B0/FFFFFF?text=数据结构", Rating=4.7, Views=320, Teacher="王教授" },
				new Recommendation{ Id=5, Type="weak", Title="小班辅导：算法设计", Description="小班制算法设计辅导，针对性解决学习困难", Reason="算法设计需要个性化指导，小班制更适合你", Objectives="掌握常用算法，提高编程效率", Duration="每周2次", Difficulty="中级", Tags=new(){"算法","小班","辅导"}, Image="https://via.placeholder.com/300x200/607D8B/FFFFFF?text=算法辅导", Rating=4.9, Students=12, Teacher="陈教授", MaxStudents=15 }
			},
			["advanced"] = new List<Recommendation>
			{
				new Recommendation{ Id=6, Type="advanced", Title="机器学习进阶", Description="深度学习算法理论与实践，适合有基础的学生", Reason="你在数学和编程方面表现优秀，适合学习前沿技术", Objectives="掌握机器学习核心算法，能够独立开发AI应用", Duration="16周", Difficulty="高级", Tags=new(){"机器学习","深度学习","进阶"}, Image="https://via.placeholder.com/300x200/E91E63/FFFFFF?text=机器学习", Rating=4.8, Students=80, Credits=3, Teacher="刘教授", Semester="2024-2" },
				new Recommendation{ Id=7, Type="advanced", Title="AI图像识别项目", Description="基于深度学习的图像识别系统开发项目", Reason="结合你的技术优势，参与实际项目开发", Objectives="完成完整的AI项目，获得实战经验", Duration="3个月", Difficulty="高级", Tags=new(){"AI","图像识别","项目"}, Image="https://via.placeholder.com/300x200/795548/FFFFFF?text=AI项目", Rating=4.9, Students=6, Mentor="赵教授", MaxStudents=8 },
				new Recommendation{ Id=8, Type="advanced", Title="全国大学生算法竞赛", Description="提升算法能力，展示编程实力", Reason="你的算法基础扎实，适合参加高水平竞赛", Objectives="在竞赛中取得优异成绩，提升算法能力", Duration="4个月", Difficulty="高级", Tags=new(){"竞赛","算法","编程"}, Image="https://via.placeholder.com/300x200/3F51B5/FFFFFF?text=算法竞赛", Participants=200, StartDate="2024-03-01", EndDate="2024-06-30", Organizer="计算机学院" }
			},
			["interest"] = new List<Recommendation>
			{
				new Recommendation{ Id=9, Type="interest", Title="人工智能前沿讲座", Description="邀请业界专家分享AI最新发展趋势", Reason="拓展你的技术视野，了解行业最新动态", Objectives="了解AI技术发展趋势，建立行业认知", Duration="2小时", Difficulty="中级", Tags=new(){"AI","讲座","前沿"}, Image="https://via.placeholder.com/300x200/00BCD4/FFFFFF?text=AI讲座", Seats=200, Registered=180, Date="2024-02-15", Time="14:00-16:00", Speaker="业界专家", Location="学术报告厅" },
				new Recommendation{ Id=10, Type="interest", Title="大数据实验室招募", Description="参与大数据分析项目，获得实践经验", Reason="结合你的技术兴趣，获得实际项目经验", Objectives="掌握大数据分析技能，完成实际项目", Duration="长期", Difficulty="中级", Tags=new(){"大数据","实验室","实践"}, Image="https://via.placeholder.com/300x200/8BC34A/FFFFFF?text=大数据实验室", Rating=4.7, Students=15, Mentor="孙教授", MaxStudents=20 },
				new Recommendation{ Id=11, Type="interest", Title="腾讯AI实验室实习", Description="知名企业实习机会，接触前沿技术", Reason="你的技术能力符合企业要求，是难得的实习机会", Objectives="获得企业实习经验，提升职业竞争力", Duration="3个月", Difficulty="高级", Tags=new(){"实习","腾讯","AI"}, Image="https://via.placeholder.com/300x200/FF5722/FFFFFF?text=腾讯实习", Salary="面议", Applicants=50, Company="腾讯", Location="深圳" }
			}
		};

		[HttpGet]
		public IActionResult List([FromQuery] string? type, [FromQuery] int page = 1, [FromQuery] int limit = 10)
		{
			List<Recommendation> resources = new();
			if (!string.IsNullOrWhiteSpace(type))
			{
				if (!Data.ContainsKey(type)) return BadRequest(new { error = "推荐类型无效" });
				resources = Data[type];
			}
			else
			{
				foreach (var kv in Data) resources.AddRange(kv.Value);
			}
			var start = (page - 1) * limit;
			var pageList = resources.Skip(start).Take(limit).ToList();
			Response.Headers["Cache-Control"] = "public, max-age=300";
			return Ok(new { resources = pageList, pagination = new { currentPage = page, totalPages = (int)Math.Ceiling(resources.Count / (double)limit), totalItems = resources.Count, itemsPerPage = limit } });
		}

		[HttpGet("type/{type}")]
		public IActionResult ByType(string type, [FromQuery] int page = 1, [FromQuery] int limit = 10)
		{
			if (!Data.ContainsKey(type)) return BadRequest(new { error = "推荐类型无效" });
			var resources = Data[type];
			var start = (page - 1) * limit;
			var pageList = resources.Skip(start).Take(limit).ToList();
			Response.Headers["Cache-Control"] = "public, max-age=300";
			return Ok(new { type, resources = pageList, pagination = new { currentPage = page, totalPages = (int)Math.Ceiling(resources.Count / (double)limit), totalItems = resources.Count, itemsPerPage = limit } });
		}

		[HttpGet("{id:int}")]
		public IActionResult Detail(int id)
		{
			Recommendation? found = null;
			foreach (var kv in Data)
			{
				found = kv.Value.FirstOrDefault(r => r.Id == id);
				if (found != null) break;
			}
			if (found == null) return NotFound(new { error = "推荐资源不存在" });
			return Ok(new { resource = found });
		}

		[HttpGet("search")]
		public IActionResult Search([FromQuery] string? q, [FromQuery] string? type, [FromQuery] string? difficulty, [FromQuery] string? tags)
		{
			List<Recommendation> resources = new();
			if (!string.IsNullOrWhiteSpace(type) && Data.ContainsKey(type)) resources = Data[type];
			else foreach (var kv in Data) resources.AddRange(kv.Value);
			if (!string.IsNullOrWhiteSpace(q))
			{
				var query = q.ToLowerInvariant();
				resources = resources.Where(r =>
					r.Title.ToLowerInvariant().Contains(query) ||
					r.Description.ToLowerInvariant().Contains(query) ||
					r.Tags.Any(t => t.ToLowerInvariant().Contains(query))
				).ToList();
			}
			if (!string.IsNullOrWhiteSpace(difficulty)) resources = resources.Where(r => r.Difficulty == difficulty).ToList();
			if (!string.IsNullOrWhiteSpace(tags))
			{
				var arr = tags.Split(',');
				resources = resources.Where(r => arr.Any(tag => r.Tags.Contains(tag))).ToList();
			}
			return Ok(new { resources, total = resources.Count });
		}

		[HttpGet("stats/types")]
		public IActionResult TypeStats()
		{
			var stats = Data.ToDictionary(kv => kv.Key, kv => kv.Value.Count);
			return Ok(new { stats });
		}

		public class Recommendation
		{
			public int Id { get; set; }
			public string Type { get; set; } = string.Empty;
			public string Title { get; set; } = string.Empty;
			public string Description { get; set; } = string.Empty;
			public string Reason { get; set; } = string.Empty;
			public string Objectives { get; set; } = string.Empty;
			public string Duration { get; set; } = string.Empty;
			public string Difficulty { get; set; } = string.Empty;
			public List<string> Tags { get; set; } = new();
			public string Image { get; set; } = string.Empty;
			public double? Rating { get; set; }
			public int? Students { get; set; }
			public int? Credits { get; set; }
			public string? Teacher { get; set; }
			public string? Semester { get; set; }
			public int? Views { get; set; }
			public int? MaxStudents { get; set; }
			public string? Mentor { get; set; }
			public int? Participants { get; set; }
			public string? StartDate { get; set; }
			public string? EndDate { get; set; }
			public string? Organizer { get; set; }
			public int? Seats { get; set; }
			public int? Registered { get; set; }
			public string? Date { get; set; }
			public string? Time { get; set; }
			public string? Speaker { get; set; }
			public string? Location { get; set; }
			public string? Salary { get; set; }
			public int? Applicants { get; set; }
			public string? Company { get; set; }
		}
	}
} 