using VaultX.API.DTOs.Folder;

namespace VaultX.API.Interfaces.Folder
{
    public interface IFolderService
    {
        Task<FolderResponseDto> CreateFolderAsync(
            Guid userId,
            CreateFolderRequestDto request);

        Task<IEnumerable<FolderResponseDto>> GetFoldersAsync(
            Guid userId);

        Task<FolderResponseDto?> GetFolderByIdAsync(
            Guid id,
            Guid userId);

        Task<FolderResponseDto?> UpdateFolderAsync(
            Guid id,
            Guid userId,
            UpdateFolderRequestDto request);

        Task<bool> DeleteFolderAsync(
            Guid id,
            Guid userId);
    }
}