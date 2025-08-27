namespace CBackend.Domain
{
	public class Admin
	{
		public int Id { get; set; }
		public string Username { get; set; } = string.Empty;
		public string PasswordHash { get; set; } = string.Empty;
		public string Email { get; set; } = string.Empty;
		public List<string> Roles { get; set; } = new();
		public string Status { get; set; } = "active";
		public string? LastLogin { get; set; }
		public string CreatedAt { get; set; } = string.Empty;
		public string UpdatedAt { get; set; } = string.Empty;
	}

	public class AppUser
	{
		public int Id { get; set; }
		public string Username { get; set; } = string.Empty;
		public string PasswordHash { get; set; } = string.Empty;
		public string Email { get; set; } = string.Empty;
		public string Role { get; set; } = "student";
		public UserProfile Profile { get; set; } = new();
	}

	public class UserProfile
	{
		public string Major { get; set; } = string.Empty;
		public string Grade { get; set; } = string.Empty;
		public List<string> Interests { get; set; } = new();
		public string Signature { get; set; } = string.Empty;
	}
} 