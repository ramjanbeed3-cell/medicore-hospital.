namespace HealthcareAPI.DTOs;

public record PatientRegisterRequest(string Name, string Phone, string? Email, string Password);
public record PatientLoginRequest(string Phone, string Password);
public record PatientAuthResponse(string Token, int PatientId, string Name);