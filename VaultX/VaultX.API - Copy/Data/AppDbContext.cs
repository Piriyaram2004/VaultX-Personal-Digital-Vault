using Microsoft.EntityFrameworkCore;
using VaultX.API.Models;

namespace VaultX.API.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        public DbSet<User> Users { get; set; }
        public DbSet<Folder> Folders { get; set; }

        public DbSet<Document> Documents { get; set; }
        public DbSet<PasswordCredential> PasswordCredentials { get; set; }
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<PasswordCredential>()
                .HasOne(pc => pc.User)
                .WithMany(u => u.PasswordCredentials)
                .HasForeignKey(pc => pc.UserId)
                .OnDelete(DeleteBehavior.Cascade);
        }
    }
}