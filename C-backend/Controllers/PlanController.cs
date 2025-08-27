using Microsoft.AspNetCore.Mvc;

namespace CBackend.Controllers
{
	[ApiController]
	[Route("api/plan")]
	public class PlanController : ControllerBase
	{
		private static readonly List<LearningPlan> LearningPlans = new()
		{
			new LearningPlan
			{
				Id = 1,
				UserId = 1,
				Title = "机器学习学习计划",
				Description = "系统学习机器学习基础知识和实践技能",
				Type = "course",
				ResourceId = 6,
				ResourceTitle = "机器学习进阶",
				StartDate = "2024-01-15",
				EndDate = "2024-04-15",
				Status = "in_progress",
				Progress = 65,
				Milestones = new(){
					new Milestone{ Id=1, Title="完成基础理论学习", Description="掌握机器学习基本概念和算法原理", DueDate="2024-02-15", Completed=true, CompletedDate="2024-02-10" },
					new Milestone{ Id=2, Title="完成实践项目", Description="实现一个完整的机器学习项目", DueDate="2024-03-15", Completed=false },
					new Milestone{ Id=3, Title="项目答辩", Description="向导师展示学习成果", DueDate="2024-04-15", Completed=false }
				},
				DailyTasks = new(){
					new DailyTask{ Id=1, Title="观看课程视频", Description="每天观看1-2小时课程视频", Frequency="daily", Completed=true, CompletedDate="2024-02-20" },
					new DailyTask{ Id=2, Title="完成练习题", Description="完成当天课程的配套练习题", Frequency="daily", Completed=true, CompletedDate="2024-02-20" },
					new DailyTask{ Id=3, Title="代码实践", Description="编写和调试机器学习代码", Frequency="daily", Completed=false }
				},
				CreatedAt = "2024-01-10",
				UpdatedAt = "2024-02-20"
			},
			new LearningPlan
			{
				Id = 2,
				UserId = 1,
				Title = "数据结构强化",
				Description = "通过专项辅导提升数据结构掌握程度",
				Type = "tutorial",
				ResourceId = 5,
				ResourceTitle = "小班辅导：算法设计",
				StartDate = "2024-02-01",
				EndDate = "2024-05-01",
				Status = "in_progress",
				Progress = 30,
				Milestones = new(){
					new Milestone{ Id=4, Title="基础概念复习", Description="复习数据结构基本概念", DueDate="2024-02-15", Completed=true, CompletedDate="2024-02-12" },
					new Milestone{ Id=5, Title="算法练习", Description="完成算法设计练习", DueDate="2024-03-15", Completed=false },
					new Milestone{ Id=6, Title="综合测试", Description="参加综合能力测试", DueDate="2024-04-15", Completed=false }
				},
				DailyTasks = new(){
					new DailyTask{ Id=4, Title="参加辅导课", Description="每周参加2次小班辅导", Frequency="weekly", Completed=true, CompletedDate="2024-02-18" },
					new DailyTask{ Id=5, Title="完成作业", Description="完成辅导老师布置的作业", Frequency="weekly", Completed=false }
				},
				CreatedAt = "2024-01-25",
				UpdatedAt = "2024-02-18"
			}
		};

		[HttpGet]
		public IActionResult List()
		{
			var userId = 1;
			var userPlans = LearningPlans.Where(p => p.UserId == userId).ToList();
			var plansByStatus = new
			{
				not_started = userPlans.Where(p => p.Status == "not_started").ToList(),
				in_progress = userPlans.Where(p => p.Status == "in_progress").ToList(),
				completed = userPlans.Where(p => p.Status == "completed").ToList(),
				paused = userPlans.Where(p => p.Status == "paused").ToList()
			};
			return Ok(new { plans = userPlans, plansByStatus, total = userPlans.Count });
		}

		[HttpGet("{id:int}")]
		public IActionResult Detail(int id)
		{
			var userId = 1;
			var plan = LearningPlans.FirstOrDefault(p => p.Id == id && p.UserId == userId);
			if (plan is null) return NotFound(new { error = "学习计划不存在" });
			return Ok(new { plan });
		}

		[HttpPost]
		public IActionResult Create([FromBody] CreatePlanRequest request)
		{
			if (string.IsNullOrWhiteSpace(request.Title) || string.IsNullOrWhiteSpace(request.Type) || request.ResourceId <= 0)
				return BadRequest(new { error = "缺少必要参数" });
			var userId = 1;
			var plan = new LearningPlan
			{
				Id = LearningPlans.Count + 1,
				UserId = userId,
				Title = request.Title,
				Description = request.Description ?? string.Empty,
				Type = request.Type,
				ResourceId = request.ResourceId,
				ResourceTitle = request.ResourceTitle ?? string.Empty,
				StartDate = request.StartDate ?? DateTime.UtcNow.ToString("yyyy-MM-dd"),
				EndDate = request.EndDate,
				Status = "not_started",
				Progress = 0,
				Milestones = new(),
				DailyTasks = new(),
				CreatedAt = DateTime.UtcNow.ToString("yyyy-MM-dd"),
				UpdatedAt = DateTime.UtcNow.ToString("yyyy-MM-dd")
			};
			LearningPlans.Add(plan);
			return Created(string.Empty, new { message = "学习计划创建成功", plan });
		}

		[HttpPut("{id:int}/status")]
		public IActionResult UpdateStatus(int id, [FromBody] UpdateStatusRequest request)
		{
			var userId = 1;
			var idx = LearningPlans.FindIndex(p => p.Id == id && p.UserId == userId);
			if (idx == -1) return NotFound(new { error = "学习计划不存在" });
			var allowed = new[] { "not_started", "in_progress", "completed", "paused" };
			if (!allowed.Contains(request.Status)) return BadRequest(new { error = "状态值无效" });
			LearningPlans[idx].Status = request.Status;
			LearningPlans[idx].UpdatedAt = DateTime.UtcNow.ToString("yyyy-MM-dd");
			return Ok(new { message = "状态更新成功", plan = LearningPlans[idx] });
		}

		[HttpPut("{id:int}/progress")]
		public IActionResult UpdateProgress(int id, [FromBody] UpdateProgressRequest request)
		{
			if (request.Progress < 0 || request.Progress > 100) return BadRequest(new { error = "进度值必须在0-100之间" });
			var userId = 1;
			var idx = LearningPlans.FindIndex(p => p.Id == id && p.UserId == userId);
			if (idx == -1) return NotFound(new { error = "学习计划不存在" });
			LearningPlans[idx].Progress = request.Progress;
			LearningPlans[idx].UpdatedAt = DateTime.UtcNow.ToString("yyyy-MM-dd");
			if (request.Progress == 100) LearningPlans[idx].Status = "completed";
			return Ok(new { message = "进度更新成功", plan = LearningPlans[idx] });
		}

		[HttpPost("{id:int}/tasks/{taskId:int}/complete")]
		public IActionResult CompleteTask(int id, int taskId)
		{
			var userId = 1;
			var plan = LearningPlans.FirstOrDefault(p => p.Id == id && p.UserId == userId);
			if (plan is null) return NotFound(new { error = "学习计划不存在" });
			var task = plan.DailyTasks.FirstOrDefault(t => t.Id == taskId);
			if (task is null) return NotFound(new { error = "任务不存在" });
			task.Completed = true;
			task.CompletedDate = DateTime.UtcNow.ToString("yyyy-MM-dd");
			plan.UpdatedAt = DateTime.UtcNow.ToString("yyyy-MM-dd");
			var completedTasks = plan.DailyTasks.Count(t => t.Completed);
			var totalTasks = plan.DailyTasks.Count;
			if (totalTasks > 0) plan.Progress = (int)Math.Round(completedTasks * 100.0 / totalTasks);
			return Ok(new { message = "任务完成", task, plan });
		}

		[HttpPost("{id:int}/milestones/{milestoneId:int}/complete")]
		public IActionResult CompleteMilestone(int id, int milestoneId)
		{
			var userId = 1;
			var plan = LearningPlans.FirstOrDefault(p => p.Id == id && p.UserId == userId);
			if (plan is null) return NotFound(new { error = "学习计划不存在" });
			var milestone = plan.Milestones.FirstOrDefault(m => m.Id == milestoneId);
			if (milestone is null) return NotFound(new { error = "里程碑不存在" });
			milestone.Completed = true;
			milestone.CompletedDate = DateTime.UtcNow.ToString("yyyy-MM-dd");
			plan.UpdatedAt = DateTime.UtcNow.ToString("yyyy-MM-dd");
			return Ok(new { message = "里程碑完成", milestone, plan });
		}

		[HttpDelete("{id:int}")]
		public IActionResult Delete(int id)
		{
			var userId = 1;
			var idx = LearningPlans.FindIndex(p => p.Id == id && p.UserId == userId);
			if (idx == -1) return NotFound(new { error = "学习计划不存在" });
			LearningPlans.RemoveAt(idx);
			return Ok(new { message = "学习计划删除成功" });
		}

		[HttpGet("stats/summary")]
		public IActionResult Summary()
		{
			var userId = 1;
			var plans = LearningPlans.Where(p => p.UserId == userId).ToList();
			var total = plans.Count;
			var completed = plans.Count(p => p.Status == "completed");
			var inProgress = plans.Count(p => p.Status == "in_progress");
			var average = total > 0 ? (int)Math.Round(plans.Sum(p => p.Progress) * 1.0 / total) : 0;
			return Ok(new { summary = new { totalPlans = total, completedPlans = completed, inProgressPlans = inProgress, averageProgress = average } });
		}

		public class CreatePlanRequest
		{
			public string Title { get; set; } = string.Empty;
			public string? Description { get; set; }
			public string Type { get; set; } = string.Empty;
			public int ResourceId { get; set; }
			public string? ResourceTitle { get; set; }
			public string? StartDate { get; set; }
			public string? EndDate { get; set; }
		}
		public class UpdateStatusRequest { public string Status { get; set; } = string.Empty; }
		public class UpdateProgressRequest { public int Progress { get; set; } }

		public class LearningPlan
		{
			public int Id { get; set; }
			public int UserId { get; set; }
			public string Title { get; set; } = string.Empty;
			public string Description { get; set; } = string.Empty;
			public string Type { get; set; } = string.Empty;
			public int ResourceId { get; set; }
			public string ResourceTitle { get; set; } = string.Empty;
			public string? StartDate { get; set; }
			public string? EndDate { get; set; }
			public string Status { get; set; } = string.Empty;
			public int Progress { get; set; }
			public List<Milestone> Milestones { get; set; } = new();
			public List<DailyTask> DailyTasks { get; set; } = new();
			public string CreatedAt { get; set; } = string.Empty;
			public string UpdatedAt { get; set; } = string.Empty;
		}
		public class Milestone
		{
			public int Id { get; set; }
			public string Title { get; set; } = string.Empty;
			public string Description { get; set; } = string.Empty;
			public string DueDate { get; set; } = string.Empty;
			public bool Completed { get; set; }
			public string? CompletedDate { get; set; }
		}
		public class DailyTask
		{
			public int Id { get; set; }
			public string Title { get; set; } = string.Empty;
			public string Description { get; set; } = string.Empty;
			public string Frequency { get; set; } = string.Empty;
			public bool Completed { get; set; }
			public string? CompletedDate { get; set; }
		}
	}
} 