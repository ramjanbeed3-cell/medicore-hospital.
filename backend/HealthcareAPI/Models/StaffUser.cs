namespace HealthcareAPI.Models;

public enum StaffRole { SuperAdmin, DepartmentAdmin, Reception, Doctor }

// Simple staff account model. PasswordHash is produced with BCrypt (see
// Services/TokenService.cs) — never store plain-text passwords.
public class StaffUser
{
    public int Id { get; set; }
    public string Username { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;
    public StaffRole Role { get; set; }
    public int? DepartmentId { get; set; }
    public Department? Department { get; set; }

    public string? QrBadgeCode { get; set; }
}
