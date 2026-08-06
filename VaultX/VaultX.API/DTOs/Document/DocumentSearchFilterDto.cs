namespace VaultX.API.DTOs.Document
{
    public class DocumentSearchFilterDto
    {
      
            public string? SearchTerm { get; set; }

            public Guid? FolderId { get; set; }

            public string? FileType { get; set; }

            public DateTime? FromDate { get; set; }

            public DateTime? ToDate { get; set; }

            public string SortBy { get; set; } = "uploadedAt";

            public string SortOrder { get; set; } = "desc";
        }
    }


