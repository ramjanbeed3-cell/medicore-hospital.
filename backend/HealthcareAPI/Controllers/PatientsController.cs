using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using HealthcareAPI.Data;
using HealthcareAPI.DTOs;
using HealthcareAPI.Models;

namespace HealthcareAPI.Controllers;

// Patient-portal auth. Deliberately separate from AuthController (staff
// login) — patients and staff are different account types, and a patient
// token should never carry a staff Role claim.
[ApiController]
[Route("api/patients")]
public class PatientsController : ControllerBase
{
    private readonly AppDbContext _db;
    public PatientsController(AppDbContext db) => _db = db;

    [HttpPost("register")]
    public async Task<ActionResult<PatientAuthResponse>> Register(PatientRegisterRequest request)
    {
        if (await _db.Patients.AnyAsync(p => p.Phone == request.Phone))
            return Conflict(new { message = "An account with this phone number already exists" });

        var patient = new Patient
        {
            Name = request.Name,
            Phone = request.Phone,
            Email = request.Email,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.Password),
        };
        _db.Patients.Add(patient);
        await _db.SaveChangesAsync();

        // NOTE: swap this placeholder for a real patient JWT (mirror
        // TokenService, but with patient claims instead of staff roles)
        // before relying on it for authorization anywhere.
        return Ok(new PatientAuthResponse($"patient-token-{patient.Id}", patient.Id, patient.Name));
    }

    [HttpPost("login")]
    public async Task<ActionResult<PatientAuthResponse>> Login(PatientLoginRequest request)
    {
        var patient = await _db.Patients.FirstOrDefaultAsync(p => p.Phone == request.Phone);
        if (patient?.PasswordHash is null || !BCrypt.Net.BCrypt.Verify(request.Password, patient.PasswordHash))
            return Unauthorized(new { message = "No account found for this phone number, or the password is incorrect" });

        return Ok(new PatientAuthResponse($"patient-token-{patient.Id}", patient.Id, patient.Name));
    }
}