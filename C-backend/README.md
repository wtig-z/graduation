## C-backend（.NET 8 Web API）

基于原 Node.js `backend` 的等价 C#/.NET 8 版本，使用内存数据模拟，接口路径与返回结构尽量保持一致，便于前后端无缝切换与联调。

### 目录结构
- `C-backend.csproj`: 项目文件
- `Program.cs`: 启动入口（Swagger、CORS、路由、健康检查、依赖注入、异常处理中间件）
- `Common/`:
  - `Result.cs`: 统一返回模型
  - `Exceptions.cs`: 领域异常与全局异常处理中间件
- `Domain/`:
  - `Entities.cs`: 领域实体（`Admin`, `AppUser`, `UserProfile`）
- `Application/`:
  - `Interfaces/`: 应用服务接口（如 `IAuthService`）
  - `Services/`: 应用服务实现（如 `AuthService`）
- `Controllers/`: Web 层控制器（仅处理 HTTP/入参/出参，调用服务）
  - `AuthController.cs` → `/api/auth`
  - `ProfileController.cs` → `/api/profile`
  - `CoursesController.cs` → `/api/courses`
  - `ScoresController.cs` → `/api/scores`
  - `RecommendationsController.cs` → `/api/recommendations`
  - `PlanController.cs` → `/api/plan`
  - 管理端：`AdminController.cs`、`AdminUsersController.cs`、`AdminCoursesController.cs`、`AdminRecommendationsController.cs`、`AdminPlansController.cs`、`AdminReportsController.cs`

### 环境要求
- .NET SDK 8.0+
- (可选) 设置环境变量：
  - `JWT_SECRET`：JWT 签名密钥（长度 ≥ 16 字节；默认已提供安全长度）

### 快速开始
1) 进入项目目录
```bash
cd C-backend
```
2) 还原与构建
```bash
dotnet restore && dotnet build
```
3) 运行
```bash
# 推荐开发模式便于调试与查看日志
$env:ASPNETCORE_ENVIRONMENT="Development"
dotnet run
```
默认开启 Swagger 与 CORS：
- Swagger UI: `/swagger`
- 健康检查: `/health`

### 架构设计与设计模式
本项目采用“分层架构 + 依赖注入 + 中间件”的可扩展设计，便于后续迁移到数据库、替换实现和扩展新模块。

- **Domain（领域层）**：聚合核心业务对象（实体、值对象）。目前在 `Domain/Entities.cs` 定义了 `Admin`, `AppUser`, `UserProfile` 等，避免控制器之间复制粘贴模型。
- **Application（应用层）**：声明与实现业务用例（服务接口与实现）。
  - 接口在 `Application/Interfaces`（如 `IAuthService`），实现放在 `Application/Services`（如 `AuthService`）。
  - 控制器通过接口编程，便于替换实现（如从内存实现切换到 EF Core 实现）。
- **Web（接口层）**：`Controllers/*` 仅负责 HTTP 协议、参数绑定、授权校验、响应格式，具体业务委托给应用服务。
- **Common（横切关注点）**：
  - `Result<T>` 统一服务返回，控制器可直接映射到 HTTP 结果。
  - `ExceptionHandlingMiddleware` 捕获领域异常与未处理异常，统一返回 `{ error }`，降低控制器 `try/catch` 噪音。
- **依赖注入（DI）**：在 `Program.cs` 注册 `IAuthService` 等依赖：
```csharp
builder.Services.AddScoped<IAuthService, AuthService>();
```
控制器构造函数注入：
```csharp
public AuthController(IAuthService authService) { _authService = authService; }
```
- **中间件（Middleware）**：统一异常处理、开发期访问日志：
```csharp
app.UseMiddleware<ExceptionHandlingMiddleware>();
```

这套模式的好处：
- 控制器干净、可测试（不依赖具体实现）
- 服务聚合业务规则，便于复用与演进
- 统一错误与返回结构，便于前端稳定消费
- 可按模块逐步引入仓储（Repository）与数据库，不影响控制器及调用方

### 如何扩展一个新业务模块（示例）
以“课程审批”为例：
1) 在 `Domain/Entities.cs` 增加必要字段（如审核状态/人/时间），或新建值对象。
2) 在 `Application/Interfaces` 新建 `ICourseService`，声明用例（查询、筛选、审批等）。
3) 在 `Application/Services` 实现 `CourseService`（先内存实现，后可替换为 EF Core）。
4) 在 `Program.cs` 注册：
```csharp
builder.Services.AddScoped<ICourseService, CourseService>();
```
5) 在 `Controllers` 新增/调整 `AdminCoursesController` 的 Action，调用 `ICourseService`。
6) 若需要统一响应或错误，抛出 `DomainException/NotFoundException`，由中间件统一处理。

### API 说明（与 Node 版本对齐）
所有接口返回 JSON，错误时返回 `{ error: string }`。
（下文省略，详见根目录 `README.md` 的完整清单）

### 常见问题（FAQ）
- 访问 `/swagger` 404：确保后端已运行，且当前分支的 `Program.cs` 始终启用 Swagger。
- JWT 无效：确认 `Authorization: Bearer <token>` 头是否正确、`JWT_SECRET` 长度是否足够（≥ 16 字节）。
- 如何接入数据库：建议新增 `Infrastructure` 层，定义 Repository 接口与 EF Core 实现，通过 DI 注入替换内存实现。 