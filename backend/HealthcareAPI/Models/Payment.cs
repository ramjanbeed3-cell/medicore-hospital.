namespace HealthcareAPI.Models;

public enum PaymentMode { Online, Offline }
public enum PaymentStatus { Pending, Paid, Failed, Refunded }

public class Payment
{
    public int Id { get; set; }

    public int? AppointmentId { get; set; }
    public Appointment? Appointment { get; set; }

    public decimal Amount { get; set; }
    public PaymentMode Mode { get; set; }
    public PaymentStatus Status { get; set; } = PaymentStatus.Pending;

    // "UPI" | "Card" | "NetBanking" | "Cash" | "Cash/Card at counter"
    public string Method { get; set; } = string.Empty;

    // Gateway transaction id for online payments — null until the gateway
    // confirms. Wire this to your real provider's webhook/callback.
    public string? TransactionRef { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? PaidAt { get; set; }
}