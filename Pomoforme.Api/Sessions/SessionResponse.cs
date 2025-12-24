namespace Pomoforme.Api.Sessions
{
    public class SessionResponse
    {
        public Guid Id { get; set; }
        public Guid UserId { get; set; }
        public string Mode { get; set; } = "";
        public int PlannedSeconds { get; set; }
        public DateTime StartedAtUtc { get; set; }
    }
}
