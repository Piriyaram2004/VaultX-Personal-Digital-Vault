using System.ComponentModel.DataAnnotations;

namespace VaultX.API.DTOs.PasswordVault;

public class CreatePasswordCredentialRequestDto
{
    [Required]
    [MaxLength(100)]
    public string WebsiteName { get; set; } = string.Empty;

    [MaxLength(250)]
    public string? WebsiteUrl { get; set; }

    [Required]
    [MaxLength(200)]
    public string Username { get; set; } = string.Empty;

    [Required]
    public string Password { get; set; } = string.Empty;

    [MaxLength(500)]
    public string? Notes { get; set; }

    public string Category { get; set; } = string.Empty;
}