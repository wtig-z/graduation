using Microsoft.AspNetCore.Mvc;

namespace CBackend.Controllers
{
	[ApiController]
	[Route("api/admin/reports")]
	public class AdminReportsController : ControllerBase
	{
		[HttpGet("learning")]
		public IActionResult Learning([FromQuery] string? startDate = null, [FromQuery] string? endDate = null, [FromQuery] string? type = null)
		{
			var data = new
			{
				overview = new { totalUsers = 1250, activeUsers = 856, totalCourses = 89, totalPlans = 45, averageCompletionRate = 78.5, averageStudyTime = 45 },
				trends = new
				{
					daily = new[]
					{
						new { date = "2024-01-15", newUsers = 25, activeUsers = 120, completions = 89 },
						new { date = "2024-01-16", newUsers = 18, activeUsers = 115, completions = 82 },
						new { date = "2024-01-17", newUsers = 22, activeUsers = 108, completions = 75 },
						new { date = "2024-01-18", newUsers = 30, activeUsers = 125, completions = 95 },
						new { date = "2024-01-19", newUsers = 28, activeUsers = 118, completions = 88 },
						new { date = "2024-01-20", newUsers = 35, activeUsers = 130, completions = 102 },
						new { date = "2024-01-21", newUsers = 32, activeUsers = 122, completions = 91 }
					},
					weekly = new[]
					{
						new { week = "2024-W01", newUsers = 180, activeUsers = 850, completions = 620 },
						new { week = "2024-W02", newUsers = 195, activeUsers = 920, completions = 680 },
						new { week = "2024-W03", newUsers = 210, activeUsers = 980, completions = 720 }
					},
					monthly = new[]
					{
						new { month = "2024-01", newUsers = 750, activeUsers = 3500, completions = 2800 },
						new { month = "2024-02", newUsers = 820, activeUsers = 3800, completions = 3100 },
						new { month = "2024-03", newUsers = 890, activeUsers = 4100, completions = 3400 }
					}
				},
				byCategory = new Dictionary<string, object>
				{
					["前端开发"] = new { users = 450, courses = 25, completionRate = 82.5 },
					["后端开发"] = new { users = 380, courses = 20, completionRate = 75.2 },
					["人工智能"] = new { users = 220, courses = 15, completionRate = 68.8 },
					["数据科学"] = new { users = 200, courses = 29, completionRate = 71.3 }
				},
				byDifficulty = new Dictionary<string, object>
				{
					["初级"] = new { users = 680, completionRate = 85.2 },
					["中级"] = new { users = 420, completionRate = 72.8 },
					["高级"] = new { users = 150, completionRate = 58.5 }
				}
			};
			return Ok(data);
		}

		[HttpGet("activity")]
		public IActionResult Activity([FromQuery] string? startDate = null, [FromQuery] string? endDate = null)
		{
			var data = new
			{
				overview = new { totalLogins = 12500, totalPageViews = 89000, totalRecommendationClicks = 15600, averageSessionDuration = 25 },
				userActivity = new { dailyActiveUsers = 856, weeklyActiveUsers = 2100, monthlyActiveUsers = 8500, retentionRate = new { day1 = 85.2, day7 = 65.8, day30 = 45.3 } },
				pageViews = new Dictionary<string, int>
				{
					["/dashboard"] = 25000,
					["/courses"] = 18000,
					["/plans"] = 12000,
					["/recommendations"] = 15600,
					["/profile"] = 8400
				},
				userBehavior = new { averageCoursesPerUser = 3.2, averagePlansPerUser = 1.8, averageStudyTimePerDay = 45, mostActiveTime = "19:00-22:00" }
			};
			return Ok(data);
		}
	}
} 