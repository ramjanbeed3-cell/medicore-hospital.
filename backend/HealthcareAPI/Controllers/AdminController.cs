using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using HealthcareAPI.Data;
using HealthcareAPI.Models;

namespace HealthcareAPI.Controllers;

// Aggregate dashboard stats for the admin panel — one call instead of the
// frontend stitching together four separate list endpoints.
[ApiController]
[Route("api/admin")]
[Authorize(Roles = "SuperAdmin,DepartmentAdmin,Reception")]
public class AdminController : ControllerBase
{
    private readonly AppDbContext _db;
    public AdminController(AppDbContext db) => _db = db;

    [HttpGet("summary")]
    public async Task<IActionResult> Summary()
    {
        var today = DateTime.UtcNow.Date;

        var summary = new
        {
            AppointmentsToday = await _db.Appointments.CountAsync(a => a.ScheduledAt.Date == today),
            PendingAppointments = await _db.Appointments.CountAsync(a => a.Status == AppointmentStatus.Pending),
            DoctorsAvailableNow = await _db.Doctors.CountAsync(d => d.IsAvailableNow),
            MachinesFlagged = await _db.Machines.CountAsync(m => m.Status != MachineStatus.Operational),
            MedicinesLowStock = await _db.Medicines.CountAsync(m => m.StockQuantity <= m.ReorderLevel),
        };

        return Ok(summary);
    }
}
