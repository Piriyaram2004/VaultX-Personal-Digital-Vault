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
        if (string.IsNullOrWhiteSpace(cipherText))
        {
            throw new ArgumentException(
                "Cipher text cannot be empty.",
                nameof(cipherText));
        }
        byte[] encryptedData;

        try
        {
            encryptedData = Convert.FromBase64String(cipherText);
        }
        catch (FormatException)
        {
            throw new InvalidOperationException(
                "Encrypted value is not valid Base64.");
        }

        const int ivLength = 12;
        const int tagLength = 16;

        if (encryptedData.Length <= ivLength + tagLength)
        {
            throw new InvalidOperationException(
                "Encrypted value is invalid.");
        }

        byte[] iv = new byte[ivLength];
        byte[] tag = new byte[tagLength];

        int cipherLength =
            encryptedData.Length - ivLength - tagLength;

        byte[] cipherBytes = new byte[cipherLength];
        byte[] plainBytes = new byte[cipherLength];

        Buffer.BlockCopy(
            encryptedData,
            0,
            iv,
            0,
            ivLength);

        Buffer.BlockCopy(
            encryptedData,
            ivLength,
            tag,
            0,
            tagLength);

        Buffer.BlockCopy(
            encryptedData,
            ivLength + tagLength,
            cipherBytes,
            0,
            cipherLength);

        try
        {
            using var aes = new AesGcm(_key, tagLength);

            aes.Decrypt(
                iv,
                cipherBytes,
                tag,
                plainBytes);
        }
        catch (CryptographicException)
        {
            throw new InvalidOperationException(
                "The encrypted password could not be decrypted.");
        }

        return Encoding.UTF8.GetString(plainBytes);
    }

    public string Encrypt(string plainText)
    {
        if (string.IsNullOrWhiteSpace(plainText))
        {
            throw new ArgumentException(
                "Plain text cannot be empty.",
                nameof(plainText));
        }
        byte[] iv = RandomNumberGenerator.GetBytes(12);
        byte[] plainBytes = Encoding.UTF8.GetBytes(plainText);
        byte[] cipherBytes = new byte[plainBytes.Length];
        byte[] tag = new byte[16];

        using var aes = new AesGcm(_key, 16);

        aes.Encrypt(
            iv,
            plainBytes,
            cipherBytes,
            tag);

        byte[] encryptedData =
            new byte[iv.Length + tag.Length + cipherBytes.Length];

        Buffer.BlockCopy(
    iv,
    0,
    encryptedData,
    0,
    iv.Length);

        Buffer.BlockCopy(
            tag,
            0,
            encryptedData,
            iv.Length,
            tag.Length);

        Buffer.BlockCopy(
            cipherBytes,
            0,
            encryptedData,
            iv.Length + tag.Length,
            cipherBytes.Length);

        return Convert.ToBase64String(encryptedData);
    }
    public byte[] EncryptBytes(byte[] plainBytes)
    {
        if (plainBytes == null || plainBytes.Length == 0)
        {
            throw new ArgumentException(
                "File data cannot be empty.",
                nameof(plainBytes));
        }

        byte[] iv = RandomNumberGenerator.GetBytes(12);
        byte[] cipherBytes = new byte[plainBytes.Length];
        byte[] tag = new byte[16];

        using var aes = new AesGcm(_key, 16);

        aes.Encrypt(
            iv,
            plainBytes,
            cipherBytes,
            tag);

        byte[] encryptedData =
            new byte[
                iv.Length +
                tag.Length +
                cipherBytes.Length];

        Buffer.BlockCopy(
            iv,
            0,
            encryptedData,
            0,
            iv.Length);

        Buffer.BlockCopy(
            tag,
            0,
            encryptedData,
            iv.Length,
            tag.Length);

        Buffer.BlockCopy(
            cipherBytes,
            0,
            encryptedData,
            iv.Length + tag.Length,
            cipherBytes.Length);

        return encryptedData;
    }

    public byte[] DecryptBytes(byte[] encryptedBytes)
    {
        if (encryptedBytes == null ||
            encryptedBytes.Length == 0)
        {
            throw new ArgumentException(
                "Encrypted file data cannot be empty.",
                nameof(encryptedBytes));
        }

        const int ivLength = 12;
        const int tagLength = 16;

        if (encryptedBytes.Length <=
            ivLength + tagLength)
        {
            throw new InvalidOperationException(
                "Encrypted file data is invalid.");
        }

        byte[] iv = new byte[ivLength];
        byte[] tag = new byte[tagLength];

        int cipherLength =
            encryptedBytes.Length -
            ivLength -
            tagLength;

        byte[] cipherBytes =
            new byte[cipherLength];

        byte[] plainBytes =
            new byte[cipherLength];

        Buffer.BlockCopy(
            encryptedBytes,
            0,
            iv,
            0,
            ivLength);

        Buffer.BlockCopy(
            encryptedBytes,
            ivLength,
            tag,
            0,
            tagLength);

        Buffer.BlockCopy(
            encryptedBytes,
            ivLength + tagLength,
            cipherBytes,
            0,
            cipherLength);

        using var aes =
            new AesGcm(_key, tagLength);

        aes.Decrypt(
            iv,
            cipherBytes,
            tag,
            plainBytes);

        return plainBytes;
    }
}