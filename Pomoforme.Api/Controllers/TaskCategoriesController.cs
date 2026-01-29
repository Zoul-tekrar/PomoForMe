using Microsoft.AspNetCore.Mvc;
using Pomoforme.Api.Data;

namespace Pomoforme.Api.Controllers
{
    [ApiController]
    [Route("api/task-categories")]
    public class TaskCategoriesController : ControllerBase
    {
        [HttpGet]
        public ActionResult<IReadOnlyList<TaskCategoryDto>> GetAll(
        [FromQuery] Guid? userId = null)
        {
            // While you don't have auth, allow query param.
            // If no userId provided, return a single "demo user" list.
            var resolvedUserId = userId ?? Guid.Parse("11111111-1111-1111-1111-111111111111");

            var categories = TaskCategoryStore.GetForUser(resolvedUserId);
            return Ok(categories);
        }
    }
}
