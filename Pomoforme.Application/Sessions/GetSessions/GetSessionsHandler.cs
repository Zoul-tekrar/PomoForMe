using Pomoforme.Application.Interfaces;
using Pomoforme.Domain.Sessions;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Pomoforme.Application.Sessions.GetSessions
{
    public  class GetSessionsHandler
    {
        private readonly ISessionRepository _sessionRepository;

        public GetSessionsHandler(ISessionRepository sessionRepository)
        {
            _sessionRepository = sessionRepository;
        }

        public async Task<IReadOnlyList<PomodoroSession>> HandleAsync(Guid userId, CancellationToken cancellationToken = default)
        {
            return await _sessionRepository.GetSessionsForUser(userId);
        }
    }
}
