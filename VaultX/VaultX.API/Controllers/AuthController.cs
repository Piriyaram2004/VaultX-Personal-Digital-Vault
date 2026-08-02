using Microsoft.AspNetCore.Mvc;
using VaultX.API.Data;
using VaultX.API.DTOs;
using VaultX.API.Models;
using BCrypt.Net;
using Microsoft.EntityFrameworkCore;
namespace VaultX.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AuthController(AppDbContext context)
        {
            _context = context;
        }
    
    [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterRequestDto request)
        {
            if (request.Password != request.ConfirmPassword)
            {
                return BadRequest(new
                {
                    message = "Password and confirmation password do not match."
                });
            }

            string normalizedEmail = request.Email.Trim().ToLower();

            bool emailExists = await _context.Users
                .AnyAsync(user => user.Email == normalizedEmail);

            if (emailExists)
            {
                return Conflict(new
                {
                    message = "An account with this email already exists."
                });
            }

            var user = new User
            {
                Id = Guid.NewGuid(),
                FirstName = request.FirstName.Trim(),
                LastName = request.LastName.Trim(),
                Email = normalizedEmail,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.Password),
                Role = "User",
                CreatedAt = DateTime.UtcNow,
                IsActive = true
            };

            await _context.Users.AddAsync(user);
            await _context.SaveChangesAsync();

            return StatusCode(StatusCodes.Status201Created, new
            {
                message = "User registered successfully.",
                userId = user.Id,
                user.FirstName,
                user.LastName,
                user.Email,
                user.Role
            });
        }

    } }
