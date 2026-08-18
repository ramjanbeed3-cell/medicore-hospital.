using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using HealthcareAPI.Data;
using HealthcareAPI.DTOs;
using HealthcareAPI.Models;

namespace HealthcareAPI.Controllers;

[ApiController]
[Route("api/appointments")]
public class AppointmentsController : ControllerBase
{
    private readonly AppDbContext _db;
    public AppointmentsController(AppDbContext db) => _db = db;

    // GET /api/appointments — staff-only queue view (reception/admin).
    [HttpGet]
    [Authorize(Roles = "SuperAdmin,DepartmentAdmin,Reception")]
    public async Task<ActionResult<IEnumerable<Appointment>>> GetAll()
    {
        var appointments = await _db.Appointments
            .Include(a => a.Patient)
            .Include(a => a.Doctor)
            .Include(a => a.Department)
            .OrderByDescending(a => a.CreatedAt)
            .AsNoTracking()
            .ToListAsync();
        return Ok(appointments);
    }

    // POST /api/appointments — public. Handles BOTH online booking and
    // offline/walk-in registration; the only difference is `Mode` and
    // whether ScheduledAt is provided by the patient or set to "now".
    [HttpPost]
    public async Task<ActionResult<Appointment>> Create(CreateAppointmentRequest request)
    {
        var patient = await _db.Patients.FirstOrDefaultAsync(p => p.Phone == request.Phone)
            ?? new Patient { Name = request.PatientName, Phone = request.Phone };

        if (patient.Id == 0) _db.Patients.Add(patient);

        int departmentId = request.DepartmentId
            ?? (request.DoctorId.HasValue
                ? (await _db.Doctors.FindAsync(request.DoctorId.Value))?.DepartmentId ?? 0
                : 0);

        var appointment = new Appointment
        {
            Patient = patient,
            DoctorId = request.DoctorId ?? 0,
            DepartmentId = departmentId,
            Mode = request.Mode,
            ScheduledAt = request.Mode == AppointmentMode.Offline
                ? DateTime.UtcNow
                : (request.ScheduledAt ?? DateTime.UtcNow),
            Symptoms = request.Symptoms,
            Status = AppointmentStatus.Pending,
        };

        _db.Appointments.Add(appointment);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetAll), new { id = appointment.Id }, appointment);
    }

    [HttpPut("{id:int}/status")]
    [Authorize(Roles = "SuperAdmin,DepartmentAdmin,Reception")]
    public async Task<IActionResult> UpdateStatus(int id, UpdateAppointmentStatusRequest request)
    {
        var appointment = await _db.Appointments.FindAsync(id);
        if (appointment is null) return NotFound();
        appointment.Status = request.Status;
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
