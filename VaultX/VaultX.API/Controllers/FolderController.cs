using System.IdentityModel.Tokens.Jwt;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using VaultX.API.DTOs.Folder;
using VaultX.API.Interfaces.Folder;
using System.Security.Claims;

namespace VaultX.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class FolderController : ControllerBase
    {
        private readonly IFolderService _folderService;

        public FolderController(IFolderService folderService)
        {
            _folderService = folderService;
        }

        [HttpPost]
        public async Task<IActionResult> CreateFolder(
            CreateFolderRequestDto request)
        {
            var userId = GetUserId();

            if (userId == null)
            {
                return Unauthorized();
            }

            var folder = await _folderService.CreateFolderAsync(
                userId.Value,
                request);

            return CreatedAtAction(
                nameof(GetFolderById),
                new { id = folder.Id },
                folder);
        }

        [HttpGet]
        public async Task<IActionResult> GetFolders()
        {
            var userId = GetUserId();

            if (userId == null)
            {
                return Unauthorized();
            }

            var folders = await _folderService.GetFoldersAsync(
                userId.Value);

            return Ok(folders);
        }

        [HttpGet("{id:guid}")]
        public async Task<IActionResult> GetFolderById(Guid id)
        {
            var userId = GetUserId();

            if (userId == null)
            {
                return Unauthorized();
            }

            var folder = await _folderService.GetFolderByIdAsync(
                id,
                userId.Value);

            if (folder == null)
            {
                return NotFound();
            }

            return Ok(folder);
        }

        [HttpPut("{id:guid}")]
        public async Task<IActionResult> UpdateFolder(
            Guid id,
            UpdateFolderRequestDto request)
        {
            var userId = GetUserId();

            if (userId == null)
            {
                return Unauthorized();
            }

            var folder = await _folderService.UpdateFolderAsync(
                id,
                userId.Value,
                request);

            if (folder == null)
            {
                return NotFound();
            }

            return Ok(folder);
        }

        [HttpDelete("{id:guid}")]
        public async Task<IActionResult> DeleteFolder(Guid id)
        {
            var userId = GetUserId();

            if (userId == null)
            {
                return Unauthorized();
            }

            var deleted = await _folderService.DeleteFolderAsync(
                id,
                userId.Value);

            if (!deleted)
            {
                return NotFound();
            }

            return NoContent();
        }

        private Guid? GetUserId()
        {
            var userIdValue =
                User.FindFirstValue(ClaimTypes.NameIdentifier)
                ?? User.FindFirstValue(JwtRegisteredClaimNames.Sub);

            return Guid.TryParse(userIdValue, out var userId)
                ? userId
                : null;
        }
    }
}