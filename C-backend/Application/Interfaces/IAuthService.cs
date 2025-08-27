using CBackend.Common;
using CBackend.Domain;

namespace CBackend.Application.Interfaces
{
	public interface IAuthService
	{
		Result<(string token, AppUser user)> LoginUser(string username, string password);
		Result<(string token, Admin admin)> LoginAdmin(string username, string password);
	}
} 