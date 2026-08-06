using Microsoft.AspNetCore.Mvc;
using VaultX.API.Interfaces;

namespace VaultX.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DashboardController : ControllerBase
    {
        private readonly IDashboardService _dashboardService;

        public DashboardController(IDashboardService dashboardService)
        {
            _dashboardService = dashboardService;
        }

        [HttpGet]
        public IActionResult GetDashboard()
        {
            var data = _dashboardService.GetDashboardData();

            return Ok(data);
        }
    }
}