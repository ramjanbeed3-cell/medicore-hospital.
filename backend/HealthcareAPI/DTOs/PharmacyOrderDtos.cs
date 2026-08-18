namespace HealthcareAPI.DTOs;

public record PharmacyOrderItem(int MedicineId, int Quantity);
public record PlacePharmacyOrderRequest(string PatientPhone, List<PharmacyOrderItem> Items);