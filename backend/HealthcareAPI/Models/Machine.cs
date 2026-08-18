namespace HealthcareAPI.Models;

public enum MachineStatus { Operational, Maintenance, OutOfService }

public class Machine
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public int DepartmentId { get; set; }
    public Department? Department { get; set; }
    public MachineStatus Status { get; set; }
    public bool Is24x7 { get; set; }
    public DateTime LastMaintenance { get; set; }
}
