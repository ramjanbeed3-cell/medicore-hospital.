using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using HealthcareAPI.Data;
using HealthcareAPI.Models;

namespace HealthcareAPI.Controllers;

[ApiController]
[Route("api/doctors")]
public class DoctorsController : ControllerBase
{
    private readonly AppDbContext _db;
    public DoctorsController(AppDbContext db) => _db = db;

    // GET /api/doctors?departmentId=&specialization=&availableNow=&is24x7=&search=
    // Public endpoint — this is what drives the "real-time availability" homepage.
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Doctor>>> GetAll(
        [FromQuery] int? departmentId,
        [FromQuery] string? specialization,
        [FromQuery] bool? availableNow,
        [FromQuery] bool? is24x7,
        [FromQuery] string? search)
    {
        var query = _db.Doctors.Include(d => d.Department).AsNoTracking().AsQueryable();

        if (departmentId.HasValue) query = query.Where(d => d.DepartmentId == departmentId);
        if (!string.IsNullOrWhiteSpace(specialization)) query = query.Where(d => d.Specialization.Contains(specialization));
        if (availableNow == true) query = query.Where(d => d.IsAvailableNow);
        if (is24x7 == true) query = query.Where(d => d.Is24x7);
        if (!string.IsNullOrWhiteSpace(search))
            query = query.Where(d => d.Name.Contains(search) || d.Specialization.Contains(search));

        return Ok(await query.ToListAsync());
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<Doctor>> GetById(int id)
    {
        var doctor = await _db.Doctors.Include(d => d.Department).FirstOrDefaultAsync(d => d.Id == id);
        return doctor is null ? NotFound() : Ok(doctor);
    }

    [HttpPost]
    [Authorize(Roles = "SuperAdmin,DepartmentAdmin")]
    public async Task<ActionResult<Doctor>> Create(Doctor doctor)
    {
        _db.Doctors.Add(doctor);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = doctor.Id }, doctor);
    }

    // PATCH-style toggle used by front-desk staff to flip a doctor's live status.
    [HttpPut("{id:int}/availability")]
    [Authorize(Roles = "SuperAdmin,DepartmentAdmin,Reception")]
    public async Task<IActionResult> SetAvailability(int id, [FromBody] bool isAvailableNow)
    {
        var doctor = await _db.Doctors.FindAsync(id);
        if (doctor is null) return NotFound();
        doctor.IsAvailableNow = isAvailableNow;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = "SuperAdmin,DepartmentAdmin")]
    public async Task<IActionResult> Update(int id, Doctor updated)
    {
        if (id != updated.Id) return BadRequest();
        _db.Entry(updated).State = EntityState.Modified;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    [Authorize(Roles = "SuperAdmin")]
    public async Task<IActionResult> Delete(int id)
    {
        var doctor = await _db.Doctors.FindAsync(id);
        if (doctor is null) return NotFound();
        _db.Doctors.Remove(doctor);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
