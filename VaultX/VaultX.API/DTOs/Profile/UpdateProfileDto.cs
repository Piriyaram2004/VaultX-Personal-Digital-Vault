using System.ComponentModel.DataAnnotations;

namespace VaultX.API.DTOs.Profile
{
    public class UpdateProfileDto
    {
        [Required]
        [StringLength(100)]
        public string FullName { get; set; } = string.Empty;
    }
}