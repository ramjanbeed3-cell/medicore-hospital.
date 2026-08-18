namespace HealthcareAPI.Models;

public enum CheckInTargetType { Room, Staff }

// One row per QR scan at the reception station — a room-door badge or a
// staff ID badge — with an optional visitor photo captured at the same time.
public class CheckInLog
{
    public int Id { get; set; }
    public CheckInTargetType TargetType { get; set; }
    public string TargetCode { get; set; } = string.Empty;
    public string StaffName { get; set; } = string.Empty;

    // Stored as a data URL for this scaffold; move to blob storage
    // (Azure Blob, S3) and store a URL here instead before going live.
    public string? PhotoDataUrl { get; set; }

    public DateTime Timestamp { get; set; } = DateTime.UtcNow;
}