using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using HealthcareAPI.Data;
using HealthcareAPI.Models;

namespace HealthcareAPI.Controllers;

[ApiController]
[Route("api/machines")]
public class MachinesController : ControllerBase
{
    private readonly AppDbContext _db;
    public MachinesController(AppDbContext db) => _db = db;

    // GET /api/machines?departmentId=&status=
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Machine>>> GetAll(
        [FromQuery] int? departmentId, [FromQuery] MachineStatus? status)
    {
        var query = _db.Machines.AsNoTracking().AsQueryable();
        if (departmentId.HasValue) query = query.Where(m => m.DepartmentId == departmentId);
        if (status.HasValue) query = query.Where(m => m.Status == status);
        return Ok(await query.ToListAsync());
    }

    [HttpPost]
    [Authorize(Roles = "SuperAdmin,DepartmentAdmin")]
    public async Task<ActionResult<Machine>> Create(Machine machine)
    {
        _db.Machines.Add(machine);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetAll), new { }, machine);
    }

    [HttpPut("{id:int}/status")]
    [Authorize(Roles = "SuperAdmin,DepartmentAdmin")]
    public async Task<IActionResult> UpdateStatus(int id, [FromBody] MachineStatus status)
    {
        var machine = await _db.Machines.FindAsync(id);
        if (machine is null) return NotFound();
        machine.Status = status;
        machine.LastMaintenance = status == MachineStatus.Maintenance ? DateTime.UtcNow : machine.LastMaintenance;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    [Authorize(Roles = "SuperAdmin")]
    public async Task<IActionResult> Delete(int id)
    {
        var machine = await _db.Machines.FindAsync(id);
        if (machine is null) return NotFound();
        _db.Machines.Remove(machine);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
