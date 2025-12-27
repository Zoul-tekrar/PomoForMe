using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Pomoforme.Domain.Sessions
{
    public class PomoActivity
    {
        public Guid Id { get; private set; }
        public Guid? UserId { get; private set; }
        public string Name { get; private set; }
        public string Description { get; private set; }
        public PomoActivity(Guid? userId, string name, string description)
        {
            UserId = userId;
            Name = name;
            Description = description;
        }


    }
}
