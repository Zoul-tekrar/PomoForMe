using Pomoforme.Domain.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Pomoforme.Domain.Sessions
{
    public class PomodoroSession
    {
        public PomodoroSession(Guid userId, PomodoroMode mode, int plannedSeconds, DateTime startedAtUtc)
        {
            if (userId == Guid.Empty) throw new DomainException("UserId cannot be empty.");
            if (plannedSeconds <= 0) throw new DomainException("PlannedSeconds must be > 0.");
            UserId = userId;
            Mode = mode;
            PlannedSeconds = plannedSeconds;
            StartedAtUtc = startedAtUtc;
        }

        public Guid Id { get; private set; }
        public Guid UserId { get; private set; }
        public PomodoroMode Mode { get; private set; }
        public int PlannedSeconds { get; private set; }
        public DateTime StartedAtUtc { get; private set; }
    }


}
