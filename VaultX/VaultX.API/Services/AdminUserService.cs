using Microsoft.EntityFrameworkCore;
using VaultX.API.Data;
using VaultX.API.DTOs.Admin;
using VaultX.API.Interfaces;

namespace VaultX.API.Services
{
    public class AdminUserService : IAdminUserService
    {
        private readonly AppDbContext _context;

        public AdminUserService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<AdminUserResponseDto>> GetAllUsersAsync()
        {
            return await _context.Users
                .AsNoTracking()
                .Select(user => new AdminUserResponseDto
                {
                    Id = user.Id,
                    FirstName = user.FirstName,
                    LastName = user.LastName,
                    Email = user.Email,
                    Role = user.Role,
                    CreatedAt = user.CreatedAt,
                    IsActive = user.IsActive,
                    DocumentCount = _context.Documents
    .Count(document =>
        document.Folder.UserId == user.Id)
                })
                .ToListAsync();
        }

        public async Task<AdminUserResponseDto?> GetUserByIdAsync(Guid userId)
        {
            return await _context.Users
                .AsNoTracking()
                .Where(user => user.Id == userId)
                .Select(user => new AdminUserResponseDto
                {
                    Id = user.Id,
                    FirstName = user.FirstName,
                    LastName = user.LastName,
                    Email = user.Email,
                    Role = user.Role,
                    CreatedAt = user.CreatedAt,
                    IsActive = user.IsActive,
                    DocumentCount = _context.Documents
    .Count(document =>
        document.Folder.UserId == user.Id)
                })
                .FirstOrDefaultAsync();
        }

        public async Task<bool> UpdateUserStatusAsync(
            Guid userId,
            UpdateUserStatusDto request)
        {
            var user = await _context.Users
                .FirstOrDefaultAsync(user => user.Id == userId);

            if (user == null)
            {
                return false;
            }

            user.IsActive = request.IsActive;

            await _context.SaveChangesAsync();

            return true;
        }
    }
}
