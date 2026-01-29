using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Pomoforme.Domain.Sessions
{

    public class TaskCategory
    {
        public Guid Id { get; init; }
        public Guid UserId { get; init; }
        public string Name { get; private set; } = default!;
        public string? Color { get; private set; }
        public bool Archived { get; private set; }
        public DateTime CreatedAtUtc { get; init; }

        public TaskCategory(Guid id, Guid userId, string name, string? color)
        {
            Id = id;
            UserId = userId;
            Name = name;
            Color = color;
            Archived = false;
            CreatedAtUtc = DateTime.UtcNow;
        }

        public void Rename(string name) => Name = name;
        public void SetColor(string? color) => Color = color;
        public void Archive() => Archived = true;
        public void Unarchive() => Archived = false;
    }
}