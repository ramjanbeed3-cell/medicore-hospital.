namespace HealthcareAPI.Models;

public enum AppointmentMode { Online, Offline }
public enum AppointmentStatus { Pending, Confirmed, Completed, Cancelled }

public class Appointment
{
    public int Id { get; set; }

    public int PatientId { get; set; }
    public Patient? Patient { get; set; }

    public int DoctorId { get; set; }
    public Doctor? Doctor { get; set; }

    public int DepartmentId { get; set; }
    public Department? Department { get; set; }

    public AppointmentMode Mode { get; set; }
    public AppointmentStatus Status { get; set; } = AppointmentStatus.Pending;
    public DateTime ScheduledAt { get; set; }
    public string? Symptoms { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
