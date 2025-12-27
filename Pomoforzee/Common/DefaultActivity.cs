using Pomoforme.Domain.Sessions;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Pomoforme.Domain.Common
{
    public static class CommonPomo
    {
        public static readonly PomoActivity _DEFAULTACTIVITY = new PomoActivity(new Guid("001"), "PomoProject", "The dedication to the pomoforme project");
    }
}
