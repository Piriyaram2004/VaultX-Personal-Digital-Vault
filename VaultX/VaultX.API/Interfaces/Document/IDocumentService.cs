using VaultX.API.DTOs.Document;

namespace VaultX.API.Interfaces.Document
{
    public interface IDocumentService
    {
        Task<DocumentResponseDto?> CreateDocumentAsync(
            Guid userId,
            CreateDocumentRequestDto request);

        Task<IEnumerable<DocumentResponseDto>> GetDocumentsAsync(
            Guid userId,
            Guid folderId);

        Task<DocumentResponseDto?> GetDocumentByIdAsync(
            Guid id,
            Guid userId);

        Task<DocumentResponseDto?> UpdateDocumentAsync(
            Guid id,
            Guid userId,
            UpdateDocumentRequestDto request);

        Task<IEnumerable<DocumentResponseDto>> SearchAndFilterDocumentsAsync(
            Guid userId,
            DocumentSearchFilterDto filter);

        Task<bool> DeleteDocumentAsync(
            Guid id,
            Guid userId);
    }
}