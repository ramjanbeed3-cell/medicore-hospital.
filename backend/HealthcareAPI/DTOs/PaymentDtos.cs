using HealthcareAPI.Models;

namespace HealthcareAPI.DTOs;

public record CreatePaymentRequest(
    int? AppointmentId,
    decimal Amount,
    PaymentMode Mode,
    string Method
);