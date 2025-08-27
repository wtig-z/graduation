using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using System.Diagnostics;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

// DI registrations
builder.Services.AddScoped<CBackend.Application.Interfaces.IAuthService, CBackend.Application.Services.AuthService>();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddCors(options =>
{
	options.AddPolicy("Default", policy =>
	{
		policy
			.AllowAnyOrigin()
			.AllowAnyHeader()
			.AllowAnyMethod();
	});
});

var app = builder.Build();

app.UseSwagger();
app.UseSwaggerUI();

app.UseCors("Default");

app.UseMiddleware<CBackend.Common.ExceptionHandlingMiddleware>();

if (app.Environment.IsDevelopment())
{
	app.Use(async (context, next) =>
	{
		var sw = Stopwatch.StartNew();
		await next();
		sw.Stop();
		Console.WriteLine($"{context.Request.Method} {context.Request.Path} - {context.Response.StatusCode} - {sw.ElapsedMilliseconds}ms");
	});
}

app.UseRouting();
app.UseAuthorization();

app.MapControllers();

app.MapGet("/health", () => Results.Json(new { status = "OK", timestamp = DateTime.UtcNow.ToString("o") }));

app.Run(); 