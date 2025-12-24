using Pomoforme.Application.Interfaces;
using Pomoforme.Domain.Sessions;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Pomoforme.Database.Repositories
{
    public class InMemorySessionRepository : ISessionRepository
    {
        private static readonly List<PomodoroSession> _sessions = new();
        public Task AddAsync(PomodoroSession session, CancellationToken ct = default)
        {
            _sessions.Add(session);
            return Task.CompletedTask;
        }

        public Task<IReadOnlyList<PomodoroSession>> GetSessionsForUser(Guid userId, CancellationToken ct = default)
        {
            var readonlyList = _sessions.Where(pm => pm.UserId == userId).ToList().AsReadOnly();

            return Task.FromResult<IReadOnlyList<PomodoroSession>>(readonlyList);
        }
    }
}
