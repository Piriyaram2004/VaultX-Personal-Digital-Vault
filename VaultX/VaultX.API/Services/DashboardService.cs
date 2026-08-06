using VaultX.API.Data;
using VaultX.API.DTOs;
using VaultX.API.Interfaces;

namespace VaultX.API.Services
{
    public class DashboardService : IDashboardService
    {
        private readonly AppDbContext _context;

        public DashboardService(AppDbContext context)
        {
            _context = context;
        }

        public DashboardDto GetDashboardData()
        {
            return new DashboardDto
            {
                TotalUsers = _context.Users.Count(),
                TotalFolders = _context.Folders.Count(),
                TotalDocuments = _context.Documents.Count(),
                TotalVaults = _context.PasswordCredentials.Count()
            };
        }
    }
}