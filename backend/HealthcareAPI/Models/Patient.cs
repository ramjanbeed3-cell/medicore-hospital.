namespace HealthcareAPI.Models;

public class Patient
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string? Email { get; set; }
    public DateTime? DateOfBirth { get; set; }
    public string? Gender { get; set; }

    public ICollection<Appointment> Appointments { get; set; } = new List<Appointment>();
}
