using Microsoft.AspNetCore.Mvc;

namespace CBackend.Controllers
{
	[ApiController]
	[Route("api/admin/plans")]
	public class AdminPlansController : ControllerBase
	{
		private static readonly List<Plan> Plans = new()
		{
			new Plan{ Id=1, Title="前端开发入门计划", Description="适合初学者的前端开发学习计划", Duration="30天", Difficulty="初级", Category="前端开发", Status="active", Tags=new(){"前端","HTML","CSS","JavaScript"}, Objectives=new(){"掌握HTML基础语法","学会CSS样式设计","理解JavaScript编程基础","能够制作简单的网页"}, Modules=new(){ new PlanModule{ Id=1, Title="HTML基础", Duration="5天", Content="HTML标签、语义化、表单等基础知识" }, new PlanModule{ Id=2, Title="CSS样式", Duration="10天", Content="CSS选择器、布局、响应式设计" }, new PlanModule{ Id=3, Title="JavaScript基础", Duration="15天", Content="变量、函数、DOM操作、事件处理" } }, Prerequisites=new List<string>(), TargetAudience="编程初学者", EstimatedHours=60, CreatedAt="2024-01-15T10:30:00Z", UpdatedAt="2024-01-20T15:00:00Z", CreatedBy="admin", EnrolledCount=1250, CompletionRate=78.5 },
			new Plan{ Id=2, Title="Vue.js 进阶计划", Description="深入学习 Vue.js 框架的高级特性", Duration="45天", Difficulty="中级", Category="前端框架", Status="active", Tags=new(){"Vue.js","前端框架","组件化"}, Objectives=new(){"掌握Vue.js核心概念","学会组件化开发","理解Vue Router和Vuex","能够开发复杂的前端应用"}, Modules=new(){ new PlanModule{ Id=4, Title="Vue.js基础", Duration="10天", Content="Vue实例、模板语法、计算属性、侦听器" }, new PlanModule{ Id=5, Title="组件化开发", Duration="15天", Content="组件注册、组件通信、生命周期" }, new PlanModule{ Id=6, Title="Vue Router", Duration="10天", Content="路由配置、导航守卫、动态路由" }, new PlanModule{ Id=7, Title="Vuex状态管理", Duration="10天", Content="State、Getters、Mutations、Actions" } }, Prerequisites=new(){"前端开发入门计划"}, TargetAudience="有前端基础的开发者", EstimatedHours=90, CreatedAt="2024-01-14T14:20:00Z", UpdatedAt="2024-01-19T10:30:00Z", CreatedBy="content_manager", EnrolledCount=890, CompletionRate=65.2 },
			new Plan{ Id=3, Title="机器学习入门计划", Description="从零开始学习机器学习基础知识", Duration="60天", Difficulty="中级", Category="人工智能", Status="active", Tags=new(){"机器学习","Python","算法"}, Objectives=new(){"理解机器学习基本概念","掌握常用机器学习算法","学会使用Python进行数据分析","能够完成简单的机器学习项目"}, Modules=new(){ new PlanModule{ Id=8, Title="Python基础", Duration="10天", Content="Python语法、数据结构、函数编程" }, new PlanModule{ Id=9, Title="数据分析基础", Duration="15天", Content="NumPy、Pandas、Matplotlib" }, new PlanModule{ Id=10, Title="机器学习算法", Duration="25天", Content="监督学习、无监督学习、模型评估" }, new PlanModule{ Id=11, Title="实战项目", Duration="10天", Content="完成一个完整的机器学习项目" } }, Prerequisites=new(){"高等数学A","程序设计基础"}, TargetAudience="理工科学生或开发者", EstimatedHours=120, CreatedAt="2024-01-13T09:15:00Z", UpdatedAt="2024-01-18T16:45:00Z", CreatedBy="admin", EnrolledCount=650, CompletionRate=45.8 }
		};

		[HttpGet]
		public IActionResult List([FromQuery] int page = 1, [FromQuery] int limit = 20, [FromQuery] string? status = null, [FromQuery] string? difficulty = null, [FromQuery] string? category = null, [FromQuery] string? search = null, [FromQuery] string sortBy = "createdAt", [FromQuery] string sortOrder = "desc")
		{
			IEnumerable<Plan> filtered = Plans;
			if (!string.IsNullOrWhiteSpace(status)) filtered = filtered.Where(p => p.Status == status);
			if (!string.IsNullOrWhiteSpace(difficulty)) filtered = filtered.Where(p => p.Difficulty == difficulty);
			if (!string.IsNullOrWhiteSpace(category)) filtered = filtered.Where(p => p.Category == category);
			if (!string.IsNullOrWhiteSpace(search))
			{
				var q = search.ToLowerInvariant();
				filtered = filtered.Where(p => p.Title.ToLowerInvariant().Contains(q) || p.Description.ToLowerInvariant().Contains(q) || p.Tags.Any(t => t.ToLowerInvariant().Contains(q)));
			}
			filtered = sortBy switch
			{
				"title" => (sortOrder == "asc" ? filtered.OrderBy(p => p.Title) : filtered.OrderByDescending(p => p.Title)),
				"enrolledCount" => (sortOrder == "asc" ? filtered.OrderBy(p => p.EnrolledCount) : filtered.OrderByDescending(p => p.EnrolledCount)),
				"completionRate" => (sortOrder == "asc" ? filtered.OrderBy(p => p.CompletionRate) : filtered.OrderByDescending(p => p.CompletionRate)),
				"estimatedHours" => (sortOrder == "asc" ? filtered.OrderBy(p => p.EstimatedHours) : filtered.OrderByDescending(p => p.EstimatedHours)),
				_ => (sortOrder == "asc" ? filtered.OrderBy(p => p.CreatedAt) : filtered.OrderByDescending(p => p.CreatedAt))
			};
			var total = filtered.Count();
			var pageItems = filtered.Skip((page - 1) * limit).Take(limit).ToList();
			return Ok(new { total, page, limit, plans = pageItems });
		}

		public class Plan
		{
			public int Id { get; set; }
			public string Title { get; set; } = string.Empty;
			public string Description { get; set; } = string.Empty;
			public string Duration { get; set; } = string.Empty;
			public string Difficulty { get; set; } = string.Empty;
			public string Category { get; set; } = string.Empty;
			public string Status { get; set; } = string.Empty;
			public List<string> Tags { get; set; } = new();
			public List<string> Objectives { get; set; } = new();
			public List<PlanModule> Modules { get; set; } = new();
			public List<string> Prerequisites { get; set; } = new();
			public string TargetAudience { get; set; } = string.Empty;
			public int EstimatedHours { get; set; }
			public string CreatedAt { get; set; } = string.Empty;
			public string UpdatedAt { get; set; } = string.Empty;
			public string CreatedBy { get; set; } = string.Empty;
			public int EnrolledCount { get; set; }
			public double CompletionRate { get; set; }
		}
		public class PlanModule
		{
			public int Id { get; set; }
			public string Title { get; set; } = string.Empty;
			public string Duration { get; set; } = string.Empty;
			public string Content { get; set; } = string.Empty;
		}
	}
} 