using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace VaultX.API.Models
{
    public class Document
    {
        public Guid Id { get; set; }

        [Required]
        [MaxLength(200)]
        public string FileName { get; set; } = string.Empty;

        [Required]
        public string FilePath { get; set; } = string.Empty;

        public long FileSize { get; set; }
        [Required]
        [MaxLength(64)]
        public string IntegrityHash { get; set; }
    = string.Empty;

        public DateTime UploadedAt { get; set; } = DateTime.UtcNow;

        [Required]
        public Guid FolderId { get; set; }

        [ForeignKey(nameof(FolderId))]
        public Folder Folder { get; set; } = null!;
    }
}