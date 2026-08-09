using VaultX.API.DTOs.Profile;

namespace VaultX.API.Interfaces
{
    public interface IProfileService
    {
        Task<ProfileResponseDto?> GetProfileAsync(Guid userId);

        Task<ProfileResponseDto?> UpdateProfileAsync(
            Guid userId,
            UpdateProfileDto request);

        Task<bool> ChangePasswordAsync(
    Guid userId,
    ChangePasswordDto request);

        Task<string?> UpdateProfileImageAsync(
    Guid userId,
    string imagePath);

        Task<bool> DeleteAccountAsync(Guid userId);
    }
}