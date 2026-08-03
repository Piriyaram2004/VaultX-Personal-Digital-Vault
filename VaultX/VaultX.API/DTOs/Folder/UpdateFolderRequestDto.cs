using System.ComponentModel.DataAnnotations;

namespace VaultX.API.DTOs.Folder
{
    public class UpdateFolderRequestDto
    {
        [Required]
        [MaxLength(100)]
        public string Name { get; set; } = string.Empty;
    }
}