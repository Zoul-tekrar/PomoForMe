namespace Pomoforme.Api.Sessions.Requests
{
    public class GetSessionsForUserResponse
    {
        public Guid UserId { get; set; }

        public IReadOnlyList<SessionResponse> Sessions { get; set; }
    }

    
}
