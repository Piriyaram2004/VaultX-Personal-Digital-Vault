using Microsoft.EntityFrameworkCore;
using VaultX.API.Data;
using VaultX.API.DTOs.Folder;
using VaultX.API.Interfaces.Folder;
using VaultX.API.Models;

namespace VaultX.API.Services.Folder
{
    public class FolderService : IFolderService
    {
        private readonly AppDbContext _context;

        public FolderService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<FolderResponseDto> CreateFolderAsync(Guid userId, CreateFolderRequestDto request)
        {
            var folder = new Models.Folder
            {
                Name = request.Name,
                UserId = userId
            };

            _context.Folders.Add(folder);

            await _context.SaveChangesAsync();

            return new FolderResponseDto
            {
                Id = folder.Id,
                Name = folder.Name,
                CreatedAt = folder.CreatedAt
            };
        }

        public async Task<bool> DeleteFolderAsync(
           Guid id,
           Guid userId)
        {
            // Get the folder together with all documents inside it
            var folder = await _context.Folders
                .Include(folder => folder.Documents)
                .FirstOrDefaultAsync(folder =>
                    folder.Id == id &&
                    folder.UserId == userId);

            if (folder == null)
            {
                return false;
            }

            // Delete every physical encrypted document
            // stored inside PrivateUploads
            foreach (var document in folder.Documents)
            {
                var fullPath = Path.Combine(
                    Directory.GetCurrentDirectory(),
                    "PrivateUploads",
                    document.FilePath);

                if (System.IO.File.Exists(fullPath))
                {
                    System.IO.File.Delete(fullPath);
                }
            }

            // Delete folder from database.
            // Related document records are cascade deleted.
            _context.Folders.Remove(folder);

            await _context.SaveChangesAsync();

            return true;
        }
        public  async Task<FolderResponseDto?> GetFolderByIdAsync(Guid id, Guid userId)
        {
            var folder = await _context.Folders
    .Where(folder => folder.Id == id && folder.UserId == userId)
    .Select(folder => new FolderResponseDto
    {
        Id = folder.Id,
        Name = folder.Name,
        CreatedAt = folder.CreatedAt
    })
    .FirstOrDefaultAsync();

            return folder;
        }

        public  async Task<IEnumerable<FolderResponseDto>> GetFoldersAsync(Guid userId)
        {
            return await _context.Folders
     .Where(folder => folder.UserId == userId)
     .OrderByDescending(folder => folder.CreatedAt)
     .Select(folder => new FolderResponseDto
     {
         Id = folder.Id,
         Name = folder.Name,
         CreatedAt = folder.CreatedAt
     })
     .ToListAsync();
        }

        public async Task<FolderResponseDto?> UpdateFolderAsync(Guid id, Guid userId, UpdateFolderRequestDto request)
        {
            var folder = await _context.Folders
     .FirstOrDefaultAsync(folder => folder.Id == id && folder.UserId == userId);

            if (folder == null)
            {
                return null;
            }

            folder.Name = request.Name;

            await _context.SaveChangesAsync();

            return new FolderResponseDto
            {
                Id = folder.Id,
                Name = folder.Name,
                CreatedAt = folder.CreatedAt
            };
        }
    }
}