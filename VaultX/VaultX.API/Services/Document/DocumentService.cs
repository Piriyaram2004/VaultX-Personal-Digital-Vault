using Microsoft.EntityFrameworkCore;
using VaultX.API.Data;
using VaultX.API.DTOs.Document;
using VaultX.API.Interfaces.Document;

namespace VaultX.API.Services.Document
{
    public class DocumentService : IDocumentService
    {
        private readonly AppDbContext _context;

        public DocumentService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<DocumentResponseDto?> CreateDocumentAsync(
            Guid userId,
            CreateDocumentRequestDto request)
        {
            var folderExists = await _context.Folders
      .AnyAsync(folder =>
          folder.Id == request.FolderId &&
          folder.UserId == userId);

            if (!folderExists)
            {
                return null;
            }

            var document = new Models.Document
            {
                FileName = request.FileName,
                FilePath = request.FilePath,
                FileSize = request.FileSize,
                FolderId = request.FolderId
            };

            _context.Documents.Add(document);

            await _context.SaveChangesAsync();

            return new DocumentResponseDto
            {
                Id = document.Id,
                FolderId = document.FolderId,
                FileName = document.FileName,
                FilePath = document.FilePath,
                FileSize = document.FileSize,
                UploadedAt = document.UploadedAt
            };
        }

        public async Task<IEnumerable<DocumentResponseDto>> GetDocumentsAsync(
            Guid userId,
            Guid folderId)
        {
            return await _context.Documents
     .Where(document =>
         document.FolderId == folderId &&
         document.Folder.UserId == userId)
     .OrderByDescending(document => document.UploadedAt)
     .Select(document => new DocumentResponseDto
     {
         Id = document.Id,
         FolderId = document.FolderId,
         FileName = document.FileName,
         FilePath = document.FilePath,
         FileSize = document.FileSize,
         UploadedAt = document.UploadedAt
     })
     .ToListAsync();
        }

        public  async Task<DocumentResponseDto?> GetDocumentByIdAsync(
            Guid id,
            Guid userId)
        {
            var document = await _context.Documents
                .Where(document =>
                    document.Id == id &&
                    document.Folder.UserId == userId)
                .Select(document => new DocumentResponseDto
                {
                    Id = document.Id,
                    FolderId = document.FolderId,
                    FileName = document.FileName,
                    FilePath = document.FilePath,
                    FileSize = document.FileSize,
                    UploadedAt = document.UploadedAt
                })
                .FirstOrDefaultAsync();

            return document;
        }

        public  async Task<DocumentResponseDto?> UpdateDocumentAsync(
            Guid id,
            Guid userId,
            UpdateDocumentRequestDto request)
        {
            var document = await _context.Documents
    .FirstOrDefaultAsync(document =>
        document.Id == id &&
        document.Folder.UserId == userId);

            if (document == null)
            {
                return null;
            }

            document.FileName = request.FileName;
 

            await _context.SaveChangesAsync();

            return new DocumentResponseDto
            {
                Id = document.Id,
                FolderId = document.FolderId,
                FileName = document.FileName,
                FilePath = document.FilePath,
                FileSize = document.FileSize,
                UploadedAt = document.UploadedAt
            };
        }

        public  async Task<bool> DeleteDocumentAsync(
            Guid id,
            Guid userId)
        {
            var document = await _context.Documents
     .FirstOrDefaultAsync(document =>
         document.Id == id &&
         document.Folder.UserId == userId);

            if (document == null)
            {
                return false;
            }

            _context.Documents.Remove(document);

            await _context.SaveChangesAsync();

            return true;
        }
    }
}