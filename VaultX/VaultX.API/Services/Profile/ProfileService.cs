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

            await _context.SaveChangesAsync();

            return new ProfileResponseDto
            {
                Id = user.Id,
                FullName = $"{user.FirstName} {user.LastName}".Trim(),
                Email = user.Email,
                CreatedAt = user.CreatedAt
            };
        }
    }
}