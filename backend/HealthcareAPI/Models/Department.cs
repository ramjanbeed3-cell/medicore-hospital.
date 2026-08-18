namespace HealthcareAPI.Models;

public class Department
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string FloorLocation { get; set; } = string.Empty;
    public bool Is24x7 { get; set; }
    public string ContactExtension { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;

    public ICollection<StaffRoom> StaffRooms { get; set; } = new List<StaffRoom>();
    public ICollection<Doctor> Doctors { get; set; } = new List<Doctor>();
    public ICollection<Machine> Machines { get; set; } = new List<Machine>();
}
