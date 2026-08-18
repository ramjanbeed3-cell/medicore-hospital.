using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using HealthcareAPI.Data;
using HealthcareAPI.Models;

namespace HealthcareAPI.Controllers;

[ApiController]
[Route("api/pharmacy")]
[Authorize(Roles = "SuperAdmin,DepartmentAdmin,Reception")]
public class PharmacyController : ControllerBase
{
    private readonly AppDbContext _db;
    public PharmacyController(AppDbContext db) => _db = db;

    [HttpGet("medicines")]
    public async Task<ActionResult<IEnumerable<Medicine>>> GetMedicines()
        => Ok(await _db.Medicines.AsNoTracking().ToListAsync());

    [HttpPost("medicines")]
    [Authorize(Roles = "SuperAdmin,DepartmentAdmin")]
    public async Task<ActionResult<Medicine>> AddMedicine(Medicine medicine)
    {
        _db.Medicines.Add(medicine);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetMedicines), medicine);
    }

    // Records a dispense event and decrements stock — this is the audit
    // trail for "where did the medicine go once it entered the hospital".
    [HttpPost("dispense")]
    public async Task<IActionResult> Dispense(MedicineDispense dispense)
    {
        var medicine = await _db.Medicines.FindAsync(dispense.MedicineId);
        if (medicine is null) return NotFound("Medicine not found");
        if (medicine.StockQuantity < dispense.QuantityDispensed) return BadRequest("Insufficient stock");

        medicine.StockQuantity -= dispense.QuantityDispensed;
        dispense.DispensedAt = DateTime.UtcNow;
        _db.MedicineDispenses.Add(dispense);
        await _db.SaveChangesAsync();
        return Ok(new { medicine.StockQuantity });
    }

    [HttpGet("low-stock")]
    public async Task<ActionResult<IEnumerable<Medicine>>> LowStock()
        => Ok(await _db.Medicines.Where(m => m.StockQuantity <= m.ReorderLevel).ToListAsync());
}
