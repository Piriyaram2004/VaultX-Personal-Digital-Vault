using VaultX.API.DTOs.Profile;

namespace VaultX.API.Interfaces
{
    public interface IProfileService
    {
        Task<ProfileResponseDto?> GetProfileAsync(Guid userId);

        Task<ProfileResponseDto?> UpdateProfileAsync(
            Guid userId,
            UpdateProfileDto request);
    }
}