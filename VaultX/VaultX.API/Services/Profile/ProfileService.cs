using Microsoft.EntityFrameworkCore;
using VaultX.API.Data;
using VaultX.API.DTOs.Profile;
using VaultX.API.Interfaces;

namespace VaultX.API.Services.Profile
{
    public class ProfileService : IProfileService
    {
        private readonly AppDbContext _context;

        public ProfileService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<ProfileResponseDto?> GetProfileAsync(Guid userId)
        {
            var user = await _context.Users
                .AsNoTracking()
                .FirstOrDefaultAsync(u => u.Id == userId);

            if (user == null)
            {
                return null;
            }

            return new ProfileResponseDto
            {
                Id = user.Id,
                FullName = $"{user.FirstName} {user.LastName}".Trim(),
                Email = user.Email,
                PhoneNumber = user.PhoneNumber,
                DateOfBirth = user.DateOfBirth,
                Address = user.Address,
                ProfileImageUrl = user.ProfileImagePath,
                CreatedAt = user.CreatedAt
            };
        }

        public async Task<ProfileResponseDto?> UpdateProfileAsync(
            Guid userId,
            UpdateProfileDto request)
        {
            var user = await _context.Users
                .FirstOrDefaultAsync(u => u.Id == userId);

            if (user == null)
            {
                return null;
            }

            string fullName = request.FullName.Trim();

            string[] nameParts = fullName.Split(
                ' ',
                2,
                StringSplitOptions.RemoveEmptyEntries);

            user.FirstName = nameParts[0];

            user.LastName = nameParts.Length > 1
                ? nameParts[1]
                : string.Empty;
            if (!string.IsNullOrWhiteSpace(request.Email))
            {
                user.Email = request.Email.Trim();
            }

            user.PhoneNumber = request.PhoneNumber;
            user.DateOfBirth = request.DateOfBirth;
            user.Address = request.Address;

            await _context.SaveChangesAsync();

            return new ProfileResponseDto
            {
                Id = user.Id,
                FullName = $"{user.FirstName} {user.LastName}".Trim(),
                Email = user.Email,
                PhoneNumber = user.PhoneNumber,
                DateOfBirth = user.DateOfBirth,
                Address = user.Address,
                CreatedAt = user.CreatedAt
            };
        }
        public async Task<bool> ChangePasswordAsync(
    Guid userId,
    ChangePasswordDto request)
        {
            var user = await _context.Users
                .FirstOrDefaultAsync(u => u.Id == userId);

            if (user == null)
            {
                return false;
            }

            bool currentPasswordCorrect =
                BCrypt.Net.BCrypt.Verify(
                    request.CurrentPassword,
                    user.PasswordHash);

            if (!currentPasswordCorrect)
            {
                return false;
            }

            user.PasswordHash =
                BCrypt.Net.BCrypt.HashPassword(
                    request.NewPassword);

            await _context.SaveChangesAsync();

            return true;
        }
        public async Task<string?> UpdateProfileImageAsync(
    Guid userId,
    string imagePath)
        {
            var user = await _context.Users
                .FirstOrDefaultAsync(u => u.Id == userId);

            if (user == null)
            {
                return null;
            }

            user.ProfileImagePath = imagePath;

            await _context.SaveChangesAsync();

            return user.ProfileImagePath;
        }
        public async Task<bool> DeleteAccountAsync(Guid userId)
        {
            var user = await _context.Users
                .FirstOrDefaultAsync(u => u.Id == userId);

            if (user == null)
            {
                return false;
            }

            _context.Users.Remove(user);

            await _context.SaveChangesAsync();

            return true;
        }
    }
}