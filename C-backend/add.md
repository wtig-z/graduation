## 新增接口编写指南（C-backend）

本项目采用“分层架构 + 依赖注入 + 中间件 + 统一返回”的模式。新增接口时，请遵循以下步骤，确保风格一致、易于扩展与维护。

### 0. 命名与约定
- 控制器使用复数资源名，路由前缀以模块分组：`[Route("api/courses")]`、`[Route("api/admin/courses")]`。
- HTTP 方法语义：GET 查询、POST 创建/动作、PUT 全量更新、PATCH 部分更新、DELETE 删除。
- 统一返回 JSON，错误由中间件返回 `{ error: string }`。
- 分页/筛选/排序参数：`page`, `limit`, `search`, `sortBy`, `sortOrder=asc|desc`。

### 1. 领域设计（如需要）
- 在 `Domain/` 定义或扩展领域实体/值对象，避免在控制器中散落数据结构。
- 示例：为课程新增“审批”字段
```csharp
// Domain/Entities.cs（示例片段）
public class CourseApproval
{
    public string? ApprovedBy { get; set; }
    public string? ApprovedAt { get; set; }
    public string Status { get; set; } = "draft"; // draft|online|offline
}
```

### 2. 定义应用服务接口（Application/Interfaces）
- 把业务用例用接口表示，便于替换实现与单元测试。
```csharp
// Application/Interfaces/ICourseService.cs
using CBackend.Common;

public interface ICourseService
{
    Result<object> ApproveCourse(int courseId, string adminName);
}
```

### 3. 编写应用服务实现（Application/Services）
- 业务规则集中在 Service，使用 `Result<T>` 返回成功/失败。
- 发生业务错误时抛 `DomainException/NotFoundException`，由中间件统一处理。
```csharp
// Application/Services/CourseService.cs
using CBackend.Common;

public class CourseService : ICourseService
{
    // 这里用内存数据演示；接入数据库时替换为 Repository
    private static readonly List<dynamic> Courses = new();

    public Result<object> ApproveCourse(int courseId, string adminName)
    {
        var course = Courses.FirstOrDefault(c => c.id == courseId);
        if (course == null) throw new NotFoundException("课程不存在");
        course.status = "online";
        course.approvedBy = adminName;
        course.approvedAt = DateTime.UtcNow.ToString("o");
        return Result<object>.Ok(new { id = course.id, status = course.status, approvedBy = course.approvedBy, approvedAt = course.approvedAt });
    }
}
```

### 4. 在 Program.cs 注册依赖（DI）
```csharp
// Program.cs（注册 DI）
builder.Services.AddScoped<ICourseService, CourseService>();
```

### 5. 编写控制器（Controllers）
- 控制器层只做：入参绑定/校验、调用 Service、返回结果。
- 异常无需 try/catch，交由 `ExceptionHandlingMiddleware` 处理。
```csharp
// Controllers/AdminCoursesController.cs（示例片段）
[HttpPut("{id:int}/approve")]
public IActionResult Approve(int id)
{
    // 实际项目中从 token 取管理员名；这里演示固定值
    var res = _courseService.ApproveCourse(id, "admin");
    return Ok(new { message = "审批通过", course = res.Data });
}
```

### 6. DTO 与验证（可选）
- 若请求体复杂，定义 DTO（放控制器同文件或新建 `Contracts/` 文件夹）。
- 参数校验建议使用 FluentValidation（后续可接入）。

### 7. 统一返回与错误处理
- 服务成功返回 `Result<T>.Ok(data)`，控制器 `return Ok(data)`。
- 业务错误：抛出 `DomainException/NotFoundException/UnauthorizedException`。
- 全局中间件 `ExceptionHandlingMiddleware` 会返回 `{ error }` 与合适的 HTTP 状态码。

### 8. Swagger 与注释
- 默认已启用 Swagger；为可读性，可添加 XML 注释（如启用 `GenerateDocumentationFile`）。
- 控制器/Action 注释简要描述用途、请求参数与响应字段。

### 9. 日志
- 开发环境内置简单访问日志（方法、路径、状态、耗时）。
- 如需业务日志，将切面/拦截放在 Service 层更合适。

### 10. 鉴权与授权（可选）
- 当前演示项目未强制开启 JWT 验证；如需保护接口，启用 `AddAuthentication().AddJwtBearer(...)` 并添加 `[Authorize]`。
- 角色/权限建议放在 Service 层校验，避免控制器膨胀。

### 11. 接入数据库（后续）
- 新增 `Infrastructure/`，定义 Repository 接口与 EF Core 实现。
- Service 依赖 Repository 接口，通过 DI 注入，替换内存集合。

### 12. 提交前检查表
- 命名与路由规范：资源名、HTTP 方法是否正确
- 分层是否清晰：控制器是否只做协议层职责
- Service 是否返回 `Result<T>` 或抛出合适异常
- 统一错误是否生效（中间件）
- 分页/筛选/排序参数是否对齐全局约定
- 文档与示例是否完善（README、add.md）

### 13. 最小可用示例（cURL）
```bash
# 审批课程
curl -X PUT http://localhost:5000/api/admin/courses/5/approve \
  -H "Content-Type: application/json"
```

---

如需我把现有某个模块（如课程/计划/推荐）的逻辑完整下沉到 Service + Repository，并补充单元测试与文档，请直接告诉我要先从哪个模块开始。 