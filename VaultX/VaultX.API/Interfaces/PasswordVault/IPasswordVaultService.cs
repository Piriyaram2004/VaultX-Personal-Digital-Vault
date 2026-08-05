using VaultX.API.DTOs.PasswordVault;

namespace VaultX.API.Interfaces.PasswordVault;

public interface IPasswordVaultService
{
    Task<PasswordCredentialResponseDto> CreateAsync(
        Guid userId,
        CreatePasswordCredentialRequestDto request);

    Task<IEnumerable<PasswordCredentialResponseDto>> GetAllAsync(
        Guid userId);

    Task<PasswordCredentialResponseDto?> GetByIdAsync(
        Guid userId,
        Guid credentialId);

    Task<PasswordCredentialResponseDto?> UpdateAsync(
        Guid userId,
        Guid credentialId,
        UpdatePasswordCredentialRequestDto request);

    Task<bool> DeleteAsync(
        Guid userId,
        Guid credentialId);
}