namespace HealthcareAPI.Models;

public class Doctor
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Specialization { get; set; } = string.Empty;
    public string Qualification { get; set; } = string.Empty;
    public int ExperienceYears { get; set; }

    public int DepartmentId { get; set; }
    public Department? Department { get; set; }

    public bool IsAvailableNow { get; set; }
    public bool Is24x7 { get; set; }
    public string Shift { get; set; } = string.Empty;

    public ICollection<Appointment> Appointments { get; set; } = new List<Appointment>();
}
