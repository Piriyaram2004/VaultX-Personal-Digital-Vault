using System.ComponentModel.DataAnnotations;

namespace VaultX.API.DTOs.Document
{
    public class UpdateDocumentRequestDto
    {
        [Required]
        [MaxLength(200)]
        public string FileName { get; set; } = string.Empty;
    }
}