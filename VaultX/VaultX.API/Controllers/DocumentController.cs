using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using VaultX.API.DTOs.Document;
using VaultX.API.Interfaces.Document;

namespace VaultX.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class DocumentController : ControllerBase
    {
        private readonly IDocumentService _documentService;

        public DocumentController(IDocumentService documentService)
        {
            _documentService = documentService;
        }

        // =========================================================
        // CREATE DOCUMENT
        // POST: api/Document
        // =========================================================
        [HttpPost]
        public async Task<IActionResult> CreateDocument(
            CreateDocumentRequestDto request)
        {
            var userId = GetUserId();

            if (userId == null)
            {
                return Unauthorized();
            }

            var document =
                await _documentService.CreateDocumentAsync(
                    userId.Value,
                    request);

            if (document == null)
            {
                return BadRequest(
                    "Folder not found or does not belong to the user.");
            }

            return CreatedAtAction(
                nameof(GetDocumentById),
                new { id = document.Id },
                document);
        }

        // =========================================================
        // UPLOAD PHYSICAL DOCUMENT
        // POST: api/Document/upload
        // =========================================================
        [HttpPost("upload")]
        [Consumes("multipart/form-data")]
        public async Task<IActionResult> UploadDocument(
           IFormFile file,
           [FromForm] Guid folderId,
           [FromForm] string documentName)
        {
            var userId = GetUserId();

            if (userId == null)
            {
                return Unauthorized();
            }

            if (file == null || file.Length == 0)
            {
                return BadRequest("No file selected.");
            }

            var uploadsFolder = Path.Combine(
                Directory.GetCurrentDirectory(),
                "wwwroot",
                "uploads");

            if (!Directory.Exists(uploadsFolder))
            {
                Directory.CreateDirectory(uploadsFolder);
            }

            var extension = Path.GetExtension(file.FileName);

            var storedFileName =
                $"{Guid.NewGuid()}{extension}";

            var fullPath = Path.Combine(
                uploadsFolder,
                storedFileName);

            using (var stream =
                new FileStream(fullPath, FileMode.Create))
            {
                await file.CopyToAsync(stream);
            }

            var request = new CreateDocumentRequestDto
            {
                FolderId = folderId,
                FileName = documentName,
                FilePath = $"uploads/{storedFileName}",
                FileSize = file.Length
            };

            var document =
                await _documentService.CreateDocumentAsync(
                    userId.Value,
                    request);

            if (document == null)
            {
                if (System.IO.File.Exists(fullPath))
                {
                    System.IO.File.Delete(fullPath);
                }

                return BadRequest(
                    "Folder not found or does not belong to the user.");
            }

            return CreatedAtAction(
                nameof(GetDocumentById),
                new { id = document.Id },
                document);
        }

        // =========================================================
        // GET DOCUMENTS BY FOLDER
        // GET: api/Document/folder/{folderId}
        // =========================================================
        [HttpGet("folder/{folderId:guid}")]
        public async Task<IActionResult> GetDocuments(Guid folderId)
        {
            var userId = GetUserId();

            if (userId == null)
            {
                return Unauthorized();
            }

            var documents =
                await _documentService.GetDocumentsAsync(
                    userId.Value,
                    folderId);

            return Ok(documents);
        }

        // =========================================================
        // SEARCH, FILTER AND SORT DOCUMENTS
        // GET: api/Document/search
        // =========================================================
        [HttpGet("search")]
        public async Task<IActionResult> SearchAndFilterDocuments(
            [FromQuery] DocumentSearchFilterDto filter)
        {
            var userId = GetUserId();

            if (userId == null)
            {
                return Unauthorized();
            }

            var documents =
                await _documentService.SearchAndFilterDocumentsAsync(
                    userId.Value,
                    filter);

            return Ok(documents);
        }

        // =========================================================
        // GET DOCUMENT BY ID
        // GET: api/Document/{id}
        // =========================================================
        [HttpGet("{id:guid}")]
        public async Task<IActionResult> GetDocumentById(Guid id)
        {
            var userId = GetUserId();

            if (userId == null)
            {
                return Unauthorized();
            }

            var document =
                await _documentService.GetDocumentByIdAsync(
                    id,
                    userId.Value);

            if (document == null)
            {
                return NotFound();
            }

            return Ok(document);
        }
        // =========================================================
        // VIEW PHYSICAL DOCUMENT
        // GET: api/Document/{id}/view
        // =========================================================
        [HttpGet("{id:guid}/view")]
        public async Task<IActionResult> ViewDocument(Guid id)
        {
            var userId = GetUserId();

            if (userId == null)
            {
                return Unauthorized();
            }

            var document =
                await _documentService.GetDocumentByIdAsync(
                    id,
                    userId.Value);

            if (document == null)
            {
                return NotFound();
            }

            var fullPath = Path.Combine(
                Directory.GetCurrentDirectory(),
                "wwwroot",
                document.FilePath);

            if (!System.IO.File.Exists(fullPath))
            {
                return NotFound("Physical file not found.");
            }

            var bytes =
                await System.IO.File.ReadAllBytesAsync(fullPath);

            var contentType =
                GetContentType(document.FileName);

            return File(
                bytes,
                contentType);
        }

        // =========================================================
        // DOWNLOAD PHYSICAL DOCUMENT
        // GET: api/Document/{id}/download
        // =========================================================
        [HttpGet("{id:guid}/download")]
        public async Task<IActionResult> DownloadDocument(Guid id)
        {
            var userId = GetUserId();

            if (userId == null)
            {
                return Unauthorized();
            }

            var document =
                await _documentService.GetDocumentByIdAsync(
                    id,
                    userId.Value);

            if (document == null)
            {
                return NotFound();
            }

            var fullPath = Path.Combine(
                Directory.GetCurrentDirectory(),
                "wwwroot",
                document.FilePath);

            if (!System.IO.File.Exists(fullPath))
            {
                return NotFound("Physical file not found.");
            }

            var bytes =
                await System.IO.File.ReadAllBytesAsync(fullPath);

            var contentType =
                GetContentType(document.FileName);

            return File(
                bytes,
                contentType,
                document.FileName);
        }
        // =========================================================
        // UPDATE DOCUMENT
        // PUT: api/Document/{id}
        // =========================================================
        [HttpPut("{id:guid}")]
        public async Task<IActionResult> UpdateDocument(
            Guid id,
            UpdateDocumentRequestDto request)
        {
            var userId = GetUserId();

            if (userId == null)
            {
                return Unauthorized();
            }

            var document =
                await _documentService.UpdateDocumentAsync(
                    id,
                    userId.Value,
                    request);

            if (document == null)
            {
                return NotFound();
            }

            return Ok(document);
        }

        // =========================================================
        // DELETE DOCUMENT
        // DELETE: api/Document/{id}
        // =========================================================
        [HttpDelete("{id:guid}")]
        public async Task<IActionResult> DeleteDocument(Guid id)
        {
            var userId = GetUserId();

            if (userId == null)
            {
                return Unauthorized();
            }

            var deleted =
                await _documentService.DeleteDocumentAsync(
                    id,
                    userId.Value);

            if (!deleted)
            {
                return NotFound();
            }

            return NoContent();
        }

        private string GetContentType(string fileName)
        {
            var extension =
                Path.GetExtension(fileName).ToLower();

            return extension switch
            {
                ".pdf" => "application/pdf",

                ".png" => "image/png",

                ".jpg" or ".jpeg"
                    => "image/jpeg",

                ".txt"
                    => "text/plain",

                ".doc"
                    => "application/msword",

                ".docx"
                    => "application/vnd.openxmlformats-officedocument.wordprocessingml.document",

                _ => "application/octet-stream"
            };
        }
        // =========================================================
        // GET LOGGED-IN USER ID FROM JWT TOKEN
        // =========================================================
        private Guid? GetUserId()
        {
            var userIdValue =
                User.FindFirstValue(ClaimTypes.NameIdentifier)
                ?? User.FindFirstValue(
                    JwtRegisteredClaimNames.Sub);

            return Guid.TryParse(
                userIdValue,
                out var userId)
                    ? userId
                    : null;
        }
    }
}