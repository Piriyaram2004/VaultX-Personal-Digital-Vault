namespace VaultX.API.DTOs.Profile
{
    public class ProfileResponseDto
    {
        public Guid Id { get; set; }

        public string FullName { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;

        public string? PhoneNumber { get; set; }

        public DateTime? DateOfBirth { get; set; }

        public string? Address { get; set; }

        public DateTime CreatedAt { get; set; }
        public string? ProfileImageUrl { get; set; }
    }
}