using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using VaultX.API.DTOs.Profile;
using VaultX.API.Interfaces;

namespace VaultX.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class ProfileController : ControllerBase
    {
        private readonly IProfileService _profileService;

        public ProfileController(IProfileService profileService)
        {
            _profileService = profileService;
        }

        [HttpGet]
        public async Task<IActionResult> GetProfile()
        {
            string? userIdValue = User.FindFirstValue(ClaimTypes.NameIdentifier);

            if (!Guid.TryParse(userIdValue, out Guid userId))
            {
                return Unauthorized(new
                {
                    message = "Invalid or missing user identity."
                });
            }

            var profile = await _profileService.GetProfileAsync(userId);

            if (profile == null)
            {
                return NotFound(new
                {
                    message = "User profile not found."
                });
            }

            return Ok(profile);
        }

        [HttpPut]
        public async Task<IActionResult> UpdateProfile(
            UpdateProfileDto request)
        {
            string? userIdValue = User.FindFirstValue(ClaimTypes.NameIdentifier);

            if (!Guid.TryParse(userIdValue, out Guid userId))
            {
                return Unauthorized(new
                {
                    message = "Invalid or missing user identity."
                });
            }

            var profile = await _profileService.UpdateProfileAsync(
                userId,
                request);

            if (profile == null)
            {
                return NotFound(new
                {
                    message = "User profile not found."
                });
            }

            return Ok(new
            {
                message = "Profile updated successfully.",
                profile
            });
        }
        [HttpPut("password")]
        public async Task<IActionResult> ChangePassword(
    ChangePasswordDto request)
        {
            string? userIdValue =
                User.FindFirstValue(
                    ClaimTypes.NameIdentifier);

            if (!Guid.TryParse(
                userIdValue,
                out Guid userId))
            {
                return Unauthorized(new
                {
                    message =
                        "Invalid or missing user identity."
                });
            }

            var changed =
                await _profileService
                    .ChangePasswordAsync(
                        userId,
                        request);

            if (!changed)
            {
                return BadRequest(new
                {
                    message =
                        "Current password is incorrect."
                });
            }

            return Ok(new
            {
                message =
                    "Password updated successfully."
            });
        }
        [HttpPost("image")]
        [Consumes("multipart/form-data")]
        public async Task<IActionResult> UploadProfileImage(
    IFormFile file)
        {
            string? userIdValue =
                User.FindFirstValue(
                    ClaimTypes.NameIdentifier);

            if (!Guid.TryParse(
                userIdValue,
                out Guid userId))
            {
                return Unauthorized(new
                {
                    message =
                        "Invalid or missing user identity."
                });
            }

            if (file == null || file.Length == 0)
            {
                return BadRequest(new
                {
                    message =
                        "No image selected."
                });
            }

            var allowedExtensions =
                new[] { ".jpg", ".jpeg", ".png", ".webp" };

            var extension =
                Path.GetExtension(
                    file.FileName
                ).ToLowerInvariant();

            if (!allowedExtensions.Contains(extension))
            {
                return BadRequest(new
                {
                    message =
                        "Only JPG, JPEG, PNG and WEBP images are allowed."
                });
            }

            var uploadsFolder =
                Path.Combine(
                    Directory.GetCurrentDirectory(),
                    "wwwroot",
                    "uploads",
                    "profiles"
                );

            if (!Directory.Exists(
                uploadsFolder))
            {
                Directory.CreateDirectory(
                    uploadsFolder);
            }

            var fileName =
                $"{Guid.NewGuid()}{extension}";

            var filePath =
                Path.Combine(
                    uploadsFolder,
                    fileName
                );

            using (var stream =
                new FileStream(
                    filePath,
                    FileMode.Create))
            {
                await file.CopyToAsync(
                    stream);
            }

            var relativePath =
                $"/uploads/profiles/{fileName}";

            var savedPath =
                await _profileService
                    .UpdateProfileImageAsync(
                        userId,
                        relativePath);

            if (savedPath == null)
            {
                return NotFound(new
                {
                    message =
                        "User profile not found."
                });
            }

            return Ok(new
            {
                message =
                    "Profile image updated successfully.",
                profileImageUrl =
                    savedPath
            });
        }
        [HttpDelete]
        public async Task<IActionResult> DeleteAccount()
        {
            string? userIdValue =
                User.FindFirstValue(
                    ClaimTypes.NameIdentifier);

            if (!Guid.TryParse(
                userIdValue,
                out Guid userId))
            {
                return Unauthorized(new
                {
                    message =
                        "Invalid or missing user identity."
                });
            }

            var deleted =
                await _profileService
                    .DeleteAccountAsync(userId);

            if (!deleted)
            {
                return NotFound(new
                {
                    message =
                        "User account not found."
                });
            }

            return Ok(new
            {
                message =
                    "Account deleted successfully."
            });
        }
    }
}