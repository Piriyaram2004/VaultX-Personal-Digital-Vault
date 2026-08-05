using System.Security.Cryptography;
using System.Text;
using VaultX.API.Interfaces.Security;

namespace VaultX.API.Services.Security;

public class EncryptionService : IEncryptionService
{
    private readonly byte[] _key;
    public EncryptionService(IConfiguration configuration)
    {
        var keyValue = configuration["Encryption:Key"]
            ?? throw new InvalidOperationException(
                "Encryption key is not configured.");

        _key = Convert.FromBase64String(keyValue);

        if (_key.Length != 32)
        {
            throw new InvalidOperationException(
                "Encryption key must be exactly 32 bytes.");
        }
    }

    public string Decrypt(string cipherText)
    {
        throw new NotImplementedException();
    }

    public string Encrypt(string plainText)
    {
        throw new NotImplementedException();
    }
}