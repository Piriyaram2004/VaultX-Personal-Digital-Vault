namespace VaultX.API.DTOs.PasswordVault;

public class PasswordCredentialResponseDto
{
    public Guid Id { get; set; }

    public string WebsiteName { get; set; } = string.Empty;

    public string? WebsiteUrl { get; set; }

    public string Username { get; set; } = string.Empty;

    public string Password { get; set; } = string.Empty;

    public string? Notes { get; set; }
    public string Category { get; set; } = string.Empty;

    public DateTime CreatedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }
}