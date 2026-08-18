namespace HealthcareAPI.Models;

// Represents the physical layout of a department: staff rooms, wards,
// diagnostic labs, and the reception/CRM desk.
public class StaffRoom
{
    public int Id { get; set; }
    public int DepartmentId { get; set; }
    public Department? Department { get; set; }

    public string RoomNumber { get; set; } = string.Empty;
    public string Type { get; set; } = string.Empty; // "Staff Room" | "Ward" | "Diagnostic Lab" | "Reception / CRM" | "Admin Office"

    public string QrCode { get; set; } = string.Empty;
}     

