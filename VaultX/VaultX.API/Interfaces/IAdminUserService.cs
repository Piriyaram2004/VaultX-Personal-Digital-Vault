using VaultX.API.DTOs.Admin;

namespace VaultX.API.Interfaces
{
    public interface IAdminUserService
    {
        Task<IEnumerable<AdminUserResponseDto>> GetAllUsersAsync();

        Task<AdminUserResponseDto?> GetUserByIdAsync(Guid userId);

        Task<bool> UpdateUserStatusAsync(
            Guid userId,
            UpdateUserStatusDto request);
    }
}