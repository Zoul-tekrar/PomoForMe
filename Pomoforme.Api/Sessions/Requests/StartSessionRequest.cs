namespace Pomoforme.Api.Sessions.Requests
{
    public class StartSessionRequest
    {
        public Guid UserId { get; set; }
        public string Mode { get; set; } = "Focus";
        public int PlannedSeconds { get; set; }

    }
}
