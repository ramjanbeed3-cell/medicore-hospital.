using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using HealthcareAPI.Data;
using HealthcareAPI.DTOs;
using HealthcareAPI.Models;

namespace HealthcareAPI.Controllers;

// Backs the reception QR-scan station (rooms and staff badges).
[ApiController]
[Route("api/checkin")]
[Authorize(Roles = "SuperAdmin,DepartmentAdmin,Reception")]
public class CheckInController : ControllerBase
{
    private readonly AppDbContext _db;
    public CheckInController(AppDbContext db) => _db = db;

    [HttpPost]
    public async Task<ActionResult<CheckInLog>> Create(CheckInRequest request)
    {
        // Best-effort match against known rooms/staff so the reception UI
        // can show what was actually scanned, not just log the raw code.
        bool matched = request.TargetType == CheckInTargetType.Room
            ? await _db.StaffRooms.AnyAsync(r => r.QrCode == request.TargetCode || r.RoomNumber == request.TargetCode)
            : await _db.StaffUsers.AnyAsync(u => u.QrBadgeCode == request.TargetCode);

        var log = new CheckInLog
        {
            TargetType = request.TargetType,
            TargetCode = request.TargetCode,
            StaffName = request.StaffName,
            PhotoDataUrl = request.PhotoDataUrl,
        };
        _db.CheckInLogs.Add(log);
        await _db.SaveChangesAsync();

        return Ok(new { log.Id, log.TargetType, log.TargetCode, log.StaffName, log.Timestamp, Matched = matched });
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<CheckInLog>>> GetAll()
    {
        var logs = await _db.CheckInLogs
            .OrderByDescending(l => l.Timestamp)
            .Take(50)
            .AsNoTracking()
            .ToListAsync();
        return Ok(logs);
    }
}