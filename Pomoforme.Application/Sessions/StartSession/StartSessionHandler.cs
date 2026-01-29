using Pomoforme.Application.Interfaces;
using Pomoforme.Domain.Common;
using Pomoforme.Domain.Sessions;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Pomoforme.Application.Sessions.StartSession
{
    public class StartSessionHandler
    {
        private readonly ISessionRepository _repo;

        public StartSessionHandler(ISessionRepository repo)
        {
            _repo = repo;
        }

        public async Task<Guid> HandleAsync(StartSessionCommand command, CancellationToken ct = default)
        {
            if (!Enum.TryParse<PomodoroMode>(command.Mode, ignoreCase: true, out var mode))
                throw new DomainException($"Invalid mode '{command.Mode}'.");

            var activity = CommonPomo._DEFAULTACTIVITY;

            var pomoRun =  new PomoRun(activity.Id, activity, DateTime.UtcNow);
            //pomoRun.AddSession();

            var session = new PomodoroSession(
                userId: command.UserId,
                mode: mode,
                plannedSeconds: command.PlannedSeconds,
                startedAtUtc: DateTime.UtcNow
            );

            await _repo.AddAsync(session, ct);

            return session.Id;
        }
    }
}
