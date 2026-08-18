using HealthcareAPI.Models;

namespace HealthcareAPI.DTOs;

public record CreateAppointmentRequest(
    string PatientName,
    string Phone,
    int? DoctorId,
    int? DepartmentId,
    AppointmentMode Mode,
    DateTime? ScheduledAt,
    string? Symptoms
);

public record UpdateAppointmentStatusRequest(AppointmentStatus Status);
