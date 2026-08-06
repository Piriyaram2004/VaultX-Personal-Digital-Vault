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