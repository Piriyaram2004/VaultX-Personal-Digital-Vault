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

        // =========================================================
        // CREATE DOCUMENT
        // =========================================================
        public async Task<DocumentResponseDto?> CreateDocumentAsync(
            Guid userId,
            CreateDocumentRequestDto request)
        {
            var folderExists = await _context.Folders.AnyAsync(folder =>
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
                IntegrityHash = request.IntegrityHash,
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

        // =========================================================
        // GET ALL DOCUMENTS FROM A FOLDER
        // =========================================================
        public async Task<IEnumerable<DocumentResponseDto>> GetDocumentsAsync(
            Guid userId,
            Guid folderId)
        {
            var folderExists = await _context.Folders.AnyAsync(folder =>
                folder.Id == folderId &&
                folder.UserId == userId);

            if (!folderExists)
            {
                return Enumerable.Empty<DocumentResponseDto>();
            }

            return await _context.Documents
                .AsNoTracking()
                .Where(document => document.FolderId == folderId)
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

        // =========================================================
        // GET DOCUMENT BY ID
        // =========================================================
        public async Task<DocumentResponseDto?> GetDocumentByIdAsync(
            Guid id,
            Guid userId)
        {
            return await _context.Documents
                .AsNoTracking()
                .Where(document =>
                    document.Id == id &&
                    _context.Folders.Any(folder =>
                        folder.Id == document.FolderId &&
                        folder.UserId == userId))
                .Select(document => new DocumentResponseDto
                {
                    Id = document.Id,
                    FolderId = document.FolderId,
                    FileName = document.FileName,
                    FilePath = document.FilePath,
                    FileSize = document.FileSize,
                    IntegrityHash = document.IntegrityHash,
                    UploadedAt = document.UploadedAt
                })
                .FirstOrDefaultAsync();
        }

        // =========================================================
        // UPDATE DOCUMENT
        // =========================================================
        public async Task<DocumentResponseDto?> UpdateDocumentAsync(
            Guid id,
            Guid userId,
            UpdateDocumentRequestDto request)
        {
            var document = await _context.Documents
                .FirstOrDefaultAsync(document =>
                    document.Id == id &&
                    _context.Folders.Any(folder =>
                        folder.Id == document.FolderId &&
                        folder.UserId == userId));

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

        // =========================================================
        // SEARCH, FILTER AND SORT DOCUMENTS
        // =========================================================
        public async Task<IEnumerable<DocumentResponseDto>>
            SearchAndFilterDocumentsAsync(
                Guid userId,
                DocumentSearchFilterDto filter)
        {
            var query = _context.Documents
                .AsNoTracking()
                .Where(document =>
                    _context.Folders.Any(folder =>
                        folder.Id == document.FolderId &&
                        folder.UserId == userId));

            // Search using file name
            if (!string.IsNullOrWhiteSpace(filter.SearchTerm))
            {
                var searchTerm = filter.SearchTerm
                    .Trim()
                    .ToLower();

                query = query.Where(document =>
                    document.FileName
                        .ToLower()
                        .Contains(searchTerm));
            }

            // Filter using folder
            if (filter.FolderId.HasValue)
            {
                query = query.Where(document =>
                    document.FolderId == filter.FolderId.Value);
            }

            // Filter using file type
            if (!string.IsNullOrWhiteSpace(filter.FileType))
            {
                var fileType = filter.FileType
                    .Trim()
                    .TrimStart('.')
                    .ToLower();

                query = query.Where(document =>
                    document.FileName
                        .ToLower()
                        .EndsWith("." + fileType));
            }

            // Filter from date
            if (filter.FromDate.HasValue)
            {
                query = query.Where(document =>
                    document.UploadedAt >= filter.FromDate.Value);
            }

            // Filter to date
            if (filter.ToDate.HasValue)
            {
                var endDate = filter.ToDate.Value
                    .Date
                    .AddDays(1);

                query = query.Where(document =>
                    document.UploadedAt < endDate);
            }

            var sortBy = filter.SortBy?
                .Trim()
                .ToLower();

            var sortOrder = filter.SortOrder?
                .Trim()
                .ToLower();

            // Sorting
            query = sortBy switch
            {
                "filename" => sortOrder == "asc"
                    ? query.OrderBy(document =>
                        document.FileName)
                    : query.OrderByDescending(document =>
                        document.FileName),

                "filesize" => sortOrder == "asc"
                    ? query.OrderBy(document =>
                        document.FileSize)
                    : query.OrderByDescending(document =>
                        document.FileSize),

                _ => sortOrder == "asc"
                    ? query.OrderBy(document =>
                        document.UploadedAt)
                    : query.OrderByDescending(document =>
                        document.UploadedAt)
            };

            return await query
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

        // =========================================================
        // DELETE DOCUMENT
        // =========================================================
        public async Task<bool> DeleteDocumentAsync(
            Guid id,
            Guid userId)
        {
            var document = await _context.Documents
                .FirstOrDefaultAsync(document =>
                    document.Id == id &&
                    _context.Folders.Any(folder =>
                        folder.Id == document.FolderId &&
                        folder.UserId == userId));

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