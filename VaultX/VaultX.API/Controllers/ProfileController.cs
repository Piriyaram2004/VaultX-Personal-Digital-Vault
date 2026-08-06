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
    }
}