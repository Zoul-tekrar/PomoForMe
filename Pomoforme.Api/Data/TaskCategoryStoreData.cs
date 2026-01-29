using System.Collections.Concurrent;

namespace Pomoforme.Api.Data
{
    public static class TaskCategoryStore
    {
        // Keyed by userId so you can simulate per-user categories.
        private static readonly ConcurrentDictionary<Guid, List<TaskCategoryDto>> _byUser = new();

        public static IReadOnlyList<TaskCategoryDto> GetForUser(Guid userId)
        {
            // Seed demo data the first time we see a user.
            var list = _byUser.GetOrAdd(userId, _ => new List<TaskCategoryDto>
        {
            new() { Id = Guid.NewGuid(), UserId = userId, Name = "React", Color = "#61DAFB", Archived = false },
            new() { Id = Guid.NewGuid(), UserId = userId, Name = "C#", Color = "#512BD4", Archived = false },
            new() { Id = Guid.NewGuid(), UserId = userId, Name = "Maths", Color = "#22C55E", Archived = false },
        });

            return list;
        }
    }

    public sealed class TaskCategoryDto
    {
        public Guid Id { get; set; }
        public Guid UserId { get; set; }
        public string Name { get; set; } = "";
        public string? Color { get; set; }
        public bool Archived { get; set; }
    }
}
