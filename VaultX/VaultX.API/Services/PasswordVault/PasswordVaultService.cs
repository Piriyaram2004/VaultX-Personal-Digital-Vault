using Microsoft.EntityFrameworkCore;
using VaultX.API.Data;
using VaultX.API.DTOs.PasswordVault;
using VaultX.API.Interfaces.PasswordVault;
using VaultX.API.Interfaces.Security;

namespace VaultX.API.Services.PasswordVault;

public class PasswordVaultService : IPasswordVaultService
{
    private readonly AppDbContext _context;
    private readonly IEncryptionService _encryptionService;

    public PasswordVaultService(
        AppDbContext context,
        IEncryptionService encryptionService)
    {
        _context = context;
        _encryptionService = encryptionService;
    }

    public async Task<PasswordCredentialResponseDto> CreateAsync(
        Guid userId,
        CreatePasswordCredentialRequestDto request)
    {
        var credential = new Models.PasswordCredential
        {
            WebsiteName = request.WebsiteName,
            WebsiteUrl = request.WebsiteUrl,
            Username = request.Username,
            EncryptedPassword = _encryptionService.Encrypt(request.Password),
            Notes = request.Notes,
            Category = request.Category,
            UserId = userId
        };

        _context.PasswordCredentials.Add(credential);

        await _context.SaveChangesAsync();

        return new PasswordCredentialResponseDto
        {
            Id = credential.Id,
            WebsiteName = credential.WebsiteName,
            WebsiteUrl = credential.WebsiteUrl,
            Username = credential.Username,
            Password = request.Password,
            Notes = credential.Notes,
            Category = credential.Category,
            CreatedAt = credential.CreatedAt,
            UpdatedAt = credential.UpdatedAt
        };
    }

    public  async Task<IEnumerable<PasswordCredentialResponseDto>> GetAllAsync(
        Guid userId)
    {
        var credentials = await _context.PasswordCredentials
     .Where(credential => credential.UserId == userId)
     .OrderByDescending(credential => credential.CreatedAt)
     .ToListAsync();

        return credentials.Select(credential =>
            new PasswordCredentialResponseDto
            {
                Id = credential.Id,
                WebsiteName = credential.WebsiteName,
                WebsiteUrl = credential.WebsiteUrl,
                Username = credential.Username,
                Password = _encryptionService.Decrypt(
                    credential.EncryptedPassword),
                Notes = credential.Notes,
                Category = credential.Category,
                CreatedAt = credential.CreatedAt,
                UpdatedAt = credential.UpdatedAt
            });
    }

    public async Task<PasswordCredentialResponseDto?> GetByIdAsync(
        Guid userId,
        Guid credentialId)
    {
        var credential = await _context.PasswordCredentials
      .FirstOrDefaultAsync(credential =>
          credential.Id == credentialId &&
          credential.UserId == userId);

        if (credential == null)
        {
            return null;
        }

        return new PasswordCredentialResponseDto
        {
            Id = credential.Id,
            WebsiteName = credential.WebsiteName,
            WebsiteUrl = credential.WebsiteUrl,
            Username = credential.Username,
            Password = _encryptionService.Decrypt(
                credential.EncryptedPassword),
            Notes = credential.Notes,
            Category = credential.Category,
            CreatedAt = credential.CreatedAt,
            UpdatedAt = credential.UpdatedAt
        };
    }

    public async Task<PasswordCredentialResponseDto?> UpdateAsync(
        Guid userId,
        Guid credentialId,
        UpdatePasswordCredentialRequestDto request)
    {
        var credential = await _context.PasswordCredentials
     .FirstOrDefaultAsync(credential =>
         credential.Id == credentialId &&
         credential.UserId == userId);

        if (credential == null)
        {
            return null;
        }

        credential.WebsiteName = request.WebsiteName;
        credential.WebsiteUrl = request.WebsiteUrl;
        credential.Username = request.Username;
        credential.EncryptedPassword =
            _encryptionService.Encrypt(request.Password);
        credential.Notes = request.Notes;
        credential.Category = request.Category;
        credential.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();

        return new PasswordCredentialResponseDto
        {
            Id = credential.Id,
            WebsiteName = credential.WebsiteName,
            WebsiteUrl = credential.WebsiteUrl,
            Username = credential.Username,
            Password = request.Password,
            Notes = credential.Notes,
            Category = credential.Category,
            CreatedAt = credential.CreatedAt,
            UpdatedAt = credential.UpdatedAt
        };
    }

    public  async Task<bool> DeleteAsync(
        Guid userId,
        Guid credentialId)
    {
        var credential = await _context.PasswordCredentials
     .FirstOrDefaultAsync(credential =>
         credential.Id == credentialId &&
         credential.UserId == userId);

        if (credential == null)
        {
            return false;
        }

        _context.PasswordCredentials.Remove(credential);

        await _context.SaveChangesAsync();

        return true;
    }
}