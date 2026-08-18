using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using HealthcareAPI.Data;
using HealthcareAPI.DTOs;
using HealthcareAPI.Models;

namespace HealthcareAPI.Controllers;

[ApiController]
[Route("api/payments")]
public class PaymentsController : ControllerBase
{
    private readonly AppDbContext _db;
    public PaymentsController(AppDbContext db) => _db = db;

    // POST /api/payments — public. Covers both flows:
    //   Mode = Online  → in production, create this as Pending, hand off to
    //                     a gateway (Razorpay/Stripe), and only flip to Paid
    //                     from that gateway's webhook/callback — never trust
    //                     a client-side "success" alone.
    //   Mode = Offline → reception collects cash/card at the counter and
    //                     records it as Paid immediately.
    // This scaffold marks both Paid immediately so the demo flow completes;
    // wire the real gateway callback before this handles real money.
    [HttpPost]
    public async Task<ActionResult<Payment>> Create(CreatePaymentRequest request)
    {
        var payment = new Payment
        {
            AppointmentId = request.AppointmentId,
            Amount = request.Amount,
            Mode = request.Mode,
            Method = request.Method,
            Status = PaymentStatus.Paid,
            PaidAt = DateTime.UtcNow,
            TransactionRef = request.Mode == PaymentMode.Online ? $"MOCK-{Guid.NewGuid():N}"[..16] : null,
        };
        _db.Payments.Add(payment);
        await _db.SaveChangesAsync();
        return Ok(payment);
    }

    [HttpGet]
    [Authorize(Roles = "SuperAdmin,DepartmentAdmin,Reception")]
    public async Task<ActionResult<IEnumerable<Payment>>> GetAll()
    {
        var payments = await _db.Payments
            .Include(p => p.Appointment)
            .OrderByDescending(p => p.CreatedAt)
            .AsNoTracking()
            .ToListAsync();
        return Ok(payments);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<Payment>> GetById(int id)
    {
        var payment = await _db.Payments.FindAsync(id);
        return payment is null ? NotFound() : Ok(payment);
    }
}