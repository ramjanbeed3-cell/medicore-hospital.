namespace HealthcareAPI.Models;

public class Medicine
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;
    public int StockQuantity { get; set; }
    public string Unit { get; set; } = string.Empty;
    public int ReorderLevel { get; set; }
}

public class MedicineDispense
{
    public int Id { get; set; }
    public int MedicineId { get; set; }
    public Medicine? Medicine { get; set; }
    public int? AppointmentId { get; set; }
    public int PatientId { get; set; }
    public int QuantityDispensed { get; set; }
    public DateTime DispensedAt { get; set; } = DateTime.UtcNow;
    public string DispensedBy { get; set; } = string.Empty;
}
