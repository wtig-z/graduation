using System.Net;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace CBackend.Common
{
	public class DomainException : Exception
	{
		public int StatusCode { get; }
		public DomainException(string message, int statusCode = 400) : base(message)
		{
			StatusCode = statusCode;
		}
	}

	public class NotFoundException : DomainException
	{
		public NotFoundException(string message) : base(message, 404) { }
	}

	public class UnauthorizedException : DomainException
	{
		public UnauthorizedException(string message = "未授权") : base(message, 401) { }
	}

	public class ExceptionHandlingMiddleware
	{
		private readonly RequestDelegate _next;
		public ExceptionHandlingMiddleware(RequestDelegate next) { _next = next; }

		public async Task InvokeAsync(HttpContext context)
		{
			try
			{
				await _next(context);
			}
			catch (DomainException ex)
			{
				context.Response.StatusCode = ex.StatusCode;
				context.Response.ContentType = "application/json";
				await context.Response.WriteAsJsonAsync(new { error = ex.Message });
			}
			catch (Exception)
			{
				context.Response.StatusCode = (int)HttpStatusCode.InternalServerError;
				context.Response.ContentType = "application/json";
				await context.Response.WriteAsJsonAsync(new { error = "服务器内部错误" });
			}
		}
	}
} 