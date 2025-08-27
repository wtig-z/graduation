using Microsoft.AspNetCore.Mvc;

namespace CBackend.Controllers
{
	[ApiController]
	[Route("api/admin/recommendations")]
	public class AdminRecommendationsController : ControllerBase
	{
		private static readonly List<Recommendation> Recs = new()
		{
			new Recommendation{ Id=1, Title="JavaScript 高级教程", Type="course", Description="深入学习JavaScript高级特性", Content="https://example.com/js-advanced", Status="active", Category="编程", Tags=new(){"JavaScript","前端","高级"}, Priority=1, TargetAudience="中级开发者", CreatedAt="2024-01-15T10:30:00Z", UpdatedAt="2024-01-20T15:00:00Z", CreatedBy="admin", ViewCount=1250, ClickCount=890 },
			new Recommendation{ Id=2, Title="Vue.js 实战指南", Type="document", Description="Vue.js框架实战开发指南", Content="https://example.com/vue-guide", Status="active", Category="前端框架", Tags=new(){"Vue.js","前端","实战"}, Priority=2, TargetAudience="初级开发者", CreatedAt="2024-01-14T14:20:00Z", UpdatedAt="2024-01-19T10:30:00Z", CreatedBy="content_manager", ViewCount=980, ClickCount=650 },
			new Recommendation{ Id=3, Title="机器学习入门", Type="video", Description="机器学习基础概念与实践", Content="https://example.com/ml-intro", Status="active", Category="人工智能", Tags=new(){"机器学习","AI","入门"}, Priority=3, TargetAudience="初学者", CreatedAt="2024-01-13T09:15:00Z", UpdatedAt="2024-01-18T16:45:00Z", CreatedBy="admin", ViewCount=2100, ClickCount=1450 }
		};

		[HttpGet]
		public IActionResult List([FromQuery] int page = 1, [FromQuery] int limit = 20, [FromQuery] string? status = null, [FromQuery] string? type = null, [FromQuery] string? category = null, [FromQuery] string? search = null, [FromQuery] string sortBy = "createdAt", [FromQuery] string sortOrder = "desc")
		{
			IEnumerable<Recommendation> filtered = Recs;
			if (!string.IsNullOrWhiteSpace(status)) filtered = filtered.Where(r => r.Status == status);
			if (!string.IsNullOrWhiteSpace(type)) filtered = filtered.Where(r => r.Type == type);
			if (!string.IsNullOrWhiteSpace(category)) filtered = filtered.Where(r => r.Category == category);
			if (!string.IsNullOrWhiteSpace(search))
			{
				var q = search.ToLowerInvariant();
				filtered = filtered.Where(r => r.Title.ToLowerInvariant().Contains(q) || r.Description.ToLowerInvariant().Contains(q) || r.Tags.Any(t => t.ToLowerInvariant().Contains(q)));
			}
			filtered = sortBy switch
			{
				"title" => (sortOrder == "asc" ? filtered.OrderBy(r => r.Title) : filtered.OrderByDescending(r => r.Title)),
				"priority" => (sortOrder == "asc" ? filtered.OrderBy(r => r.Priority) : filtered.OrderByDescending(r => r.Priority)),
				"viewCount" => (sortOrder == "asc" ? filtered.OrderBy(r => r.ViewCount) : filtered.OrderByDescending(r => r.ViewCount)),
				"clickCount" => (sortOrder == "asc" ? filtered.OrderBy(r => r.ClickCount) : filtered.OrderByDescending(r => r.ClickCount)),
				_ => (sortOrder == "asc" ? filtered.OrderBy(r => r.CreatedAt) : filtered.OrderByDescending(r => r.CreatedAt))
			};
			var total = filtered.Count();
			var pageItems = filtered.Skip((page - 1) * limit).Take(limit).ToList();
			return Ok(new { total, page, limit, recommendations = pageItems });
		}

		public class Recommendation
		{
			public int Id { get; set; }
			public string Title { get; set; } = string.Empty;
			public string Type { get; set; } = string.Empty;
			public string Description { get; set; } = string.Empty;
			public string Content { get; set; } = string.Empty;
			public string Status { get; set; } = string.Empty;
			public string Category { get; set; } = string.Empty;
			public List<string> Tags { get; set; } = new();
			public int Priority { get; set; }
			public string TargetAudience { get; set; } = string.Empty;
			public string CreatedAt { get; set; } = string.Empty;
			public string UpdatedAt { get; set; } = string.Empty;
			public string CreatedBy { get; set; } = string.Empty;
			public int ViewCount { get; set; }
			public int ClickCount { get; set; }
		}
	}
} 