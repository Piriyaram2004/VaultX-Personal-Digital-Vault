using System.ComponentModel.DataAnnotations;

namespace VaultX.API.DTOs.Document
{
    public class CreateDocumentRequestDto
    {
        [Required]
        public Guid FolderId { get; set; }

        [Required]
        [MaxLength(200)]
        public string FileName { get; set; } = string.Empty;

        [Required]
        public string FilePath { get; set; } = string.Empty;

        public long FileSize { get; set; }
        public string IntegrityHash { get; set; }
    = string.Empty;
    }
}