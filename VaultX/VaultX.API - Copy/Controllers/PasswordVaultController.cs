using System.IdentityModel.Tokens.Jwt;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using VaultX.API.DTOs.PasswordVault;
using VaultX.API.Interfaces.PasswordVault;
using System.Security.Claims;

namespace VaultX.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class PasswordVaultController : ControllerBase
{
    private readonly IPasswordVaultService _passwordVaultService;

    public PasswordVaultController(
        IPasswordVaultService passwordVaultService)
    {
        _passwordVaultService = passwordVaultService;
    }

    [HttpPost]
    public async Task<IActionResult> CreateCredential(
        CreatePasswordCredentialRequestDto request)
    {
        var userId = GetUserId();

        if (userId == null)
        {
            return Unauthorized();
        }

        var credential = await _passwordVaultService.CreateAsync(
            userId.Value,
            request);

        return CreatedAtAction(
            nameof(GetCredentialById),
            new { id = credential.Id },
            credential);
    }

    [HttpGet]
    public async Task<IActionResult> GetCredentials()
    {
        var userId = GetUserId();

        if (userId == null)
        {
            return Unauthorized();
        }

        var credentials = await _passwordVaultService.GetAllAsync(
            userId.Value);

        return Ok(credentials);
    }

    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetCredentialById(Guid id)
    {
        var userId = GetUserId();

        if (userId == null)
        {
            return Unauthorized();
        }

        var credential = await _passwordVaultService.GetByIdAsync(
            userId.Value,
            id);

        if (credential == null)
        {
            return NotFound();
        }

        return Ok(credential);
    }

    [HttpPut("{id:guid}")]
    public async Task<IActionResult> UpdateCredential(
        Guid id,
        UpdatePasswordCredentialRequestDto request)
    {
        var userId = GetUserId();

        if (userId == null)
        {
            return Unauthorized();
        }

        var credential = await _passwordVaultService.UpdateAsync(
            userId.Value,
            id,
            request);

        if (credential == null)
        {
            return NotFound();
        }

        return Ok(credential);
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> DeleteCredential(Guid id)
    {
        var userId = GetUserId();

        if (userId == null)
        {
            return Unauthorized();
        }

        var deleted = await _passwordVaultService.DeleteAsync(
            userId.Value,
            id);

        if (!deleted)
        {
            return NotFound();
        }

        return NoContent();
    }

    private Guid? GetUserId()
    {
        var userIdValue =
            User.FindFirst(ClaimTypes.NameIdentifier)?.Value
            ?? User.FindFirst(JwtRegisteredClaimNames.Sub)?.Value;

        return Guid.TryParse(userIdValue, out var userId)
            ? userId
            : null;
    }
}