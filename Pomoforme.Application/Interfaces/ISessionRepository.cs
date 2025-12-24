using Pomoforme.Domain.Sessions;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Pomoforme.Application.Interfaces
{
    public interface ISessionRepository
    {
        Task AddAsync(PomodoroSession session, CancellationToken ct = default);

        Task<IReadOnlyList<PomodoroSession>> GetSessionsForUser(Guid userId, CancellationToken ct = default);
    }
}
