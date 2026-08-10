using Microsoft.AspNetCore.Mvc;
using VaultX.API.Data;
using VaultX.API.DTOs;
using VaultX.API.Models;
using BCrypt.Net;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;
using System.IdentityModel.Tokens.Jwt;
using VaultX.API.Interfaces;
namespace VaultX.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IJwtService _jwtService;

        public AuthController(
            AppDbContext context,
            IJwtService jwtService)
        {
            _context = context;
            _jwtService = jwtService;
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


        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginRequestDto request)
        {
            string normalizedEmail = request.Email.Trim().ToLower();

            var user = await _context.Users
                .FirstOrDefaultAsync(user => user.Email == normalizedEmail);

            if (user == null)
            {
                return Unauthorized(new
                {
                    message = "Invalid email or password."
                });
            }

            if (!user.IsActive)
            {
                return Unauthorized(new
                {
                    message = "This account is inactive."
                });
            }

            bool passwordIsValid = BCrypt.Net.BCrypt.Verify(
                request.Password,
                user.PasswordHash
            );

            if (!passwordIsValid)
            {
                return Unauthorized(new
                {
                    message = "Invalid email or password."
                });
            }

            string token = _jwtService.GenerateToken(user);

            return Ok(new
            {
                message = "Login successful.",
                token,
                user = new
                {
                    user.Id,
                    user.FirstName,
                    user.LastName,
                    user.Email,
                    user.Role
                }
            });
        }

        [Authorize]
        [HttpGet("profile")]
        public IActionResult GetProfile()
        {
            string? userId = User.FindFirstValue(
     ClaimTypes.NameIdentifier);

            string? email = User.FindFirstValue(
                ClaimTypes.Email);

            string? role = User.FindFirstValue(
                ClaimTypes.Role);

            return Ok(new
            {
                message = "Protected profile accessed successfully.",
                userId,
                email,
                role
            });
        }

    } }
