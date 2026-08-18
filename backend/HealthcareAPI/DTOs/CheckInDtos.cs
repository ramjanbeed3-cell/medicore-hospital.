using HealthcareAPI.Models;

namespace HealthcareAPI.DTOs;

public record CheckInRequest(
    CheckInTargetType TargetType,
    string TargetCode,
    string StaffName,
    string? PhotoDataUrl
);