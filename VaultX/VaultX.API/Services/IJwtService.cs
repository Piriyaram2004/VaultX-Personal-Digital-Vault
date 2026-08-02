using VaultX.API.Models;

namespace VaultX.API.Services
{
    public interface IJwtService
    {
        string GenerateToken(User user);
    }
}