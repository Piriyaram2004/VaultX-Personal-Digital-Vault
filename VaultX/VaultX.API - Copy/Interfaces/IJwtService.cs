using VaultX.API.Models;

namespace VaultX.API.Interfaces
{
    public interface IJwtService
    {
        string GenerateToken(User user);
    }
}