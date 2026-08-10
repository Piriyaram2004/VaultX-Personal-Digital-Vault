namespace VaultX.API.DTOs.Folder
{
    public class FolderResponseDto
    {
        public Guid Id { get; set; }

        public string Name { get; set; } = string.Empty;

        public DateTime CreatedAt { get; set; }
    }
}