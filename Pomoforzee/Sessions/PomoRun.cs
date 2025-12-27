using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Pomoforme.Domain.Sessions
{
    public class PomoRun
    {
        private readonly List<PomodoroSession> _sessions = [];


        public Guid Id { get; private set; }
        public Guid ActivityId { get; private set; }
        public PomoActivity PomoActivity{ get; private set; }
        public IReadOnlyCollection<PomodoroSession> PomodoroSessions => _sessions.AsReadOnly();
        public DateTime StartedAt { get; private set; }
        public DateTime? EndedAt { get; private set; }
        public int ConcentrationRating { get; private set; }
        public string ConcentrationRatingReason { get; private set; }
        public PomoRun(Guid activityId, PomoActivity pomoActivity, DateTime startedAt)
        {
            if(activityId == Guid.Empty)
            {
                throw new ArgumentException("ActivityId cannot be empty");
            }
            Id = Guid.NewGuid();
            ActivityId = activityId;
            PomoActivity = pomoActivity;
            StartedAt = startedAt;
        }
        public void AddSession(PomodoroSession session)
        {
            if (EndedAt != null) throw new InvalidOperationException("Cannot add sessions to an incomplete run");
            _sessions.Add(session);
        }

        public void Complete(int concentrationRating, string? reason, DateTime endedAtUtc)
        {
            if (concentrationRating < 0 && concentrationRating > 100) throw new ArgumentOutOfRangeException("Range must be between 0 and 100");
            if (endedAtUtc < StartedAt) throw new ArgumentOutOfRangeException("Ended time cannot be before start time");
            EndedAt = endedAtUtc;
            ConcentrationRating = concentrationRating;
            ConcentrationRatingReason = reason;
        }
    }
}
