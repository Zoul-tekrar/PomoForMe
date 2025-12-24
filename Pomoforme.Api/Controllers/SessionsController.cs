using Microsoft.AspNetCore.Mvc;
using Pomoforme.Api.Sessions;
using Pomoforme.Api.Sessions.Requests;
using Pomoforme.Application.Sessions.GetSessions;
using Pomoforme.Application.Sessions.StartSession;
using Pomoforme.Domain.Sessions;

namespace Pomoforme.Api.Controllers
{
    [ApiController]
    [Route("api/sessions")]
    public class SessionsController : ControllerBase
    {
        private readonly StartSessionHandler _startSessionHandler;
        private readonly GetSessionsHandler _getUserSessionsHandler;


        public SessionsController(StartSessionHandler startSessionHandler, GetSessionsHandler getSessionsHandler)
        {
            _startSessionHandler = startSessionHandler;
            _getUserSessionsHandler = getSessionsHandler;
        }

        [HttpPost("start")]
        public async Task<ActionResult<StartSessionResponse>> Start(
            [FromBody] StartSessionRequest request,
            CancellationToken ct)
        {
            var command = new StartSessionCommand(
                UserId: request.UserId,
                Mode: request.Mode,
                PlannedSeconds: request.PlannedSeconds);

            var id = await _startSessionHandler.HandleAsync(command, ct);
            return Ok(new StartSessionResponse { SessionId = id });
        }

        [HttpGet]
        public async Task<ActionResult<GetSessionsForUserResponse>> GetSessionsForUser(
            [FromQuery] Guid userId,
            CancellationToken ct)
        {
            IReadOnlyList<PomodoroSession> userSessions = await _getUserSessionsHandler.HandleAsync(userId, ct);
            var userSessionResponses = userSessions.Select(
                us => new SessionResponse()
                {
                    Id = us.Id,
                    Mode = us.Mode.ToString(),
                    PlannedSeconds = us.PlannedSeconds,
                    StartedAtUtc = us.StartedAtUtc,
                    UserId = us.UserId
                }).ToList();
            var response = new GetSessionsForUserResponse()
            {
                UserId = userId,
                Sessions = userSessionResponses
            };
            return Ok(response);
        }
    }
}
