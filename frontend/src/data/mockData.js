// Mock data — shaped exactly like the JSON the ASP.NET Core Web API
// (see /backend) will return, so swapping USE_MOCK off in api/client.js
// requires no changes to any page component.

export const departments = [
  {
    id: 1,
    name: "Cardiology",
    floorLocation: "Block A · 2nd Floor",
    is24x7: true,
    contactExtension: "2201",
    description: "Heart & vascular care, ECG, angiography suite.",
    staffRooms: [
      { id: 101, roomNumber: "A-210", type: "Staff Room" },
      { id: 102, roomNumber: "A-212", type: "Ward" },
      { id: 103, roomNumber: "A-214", type: "Diagnostic Lab" },
    ],
  },
  {
    id: 2,
    name: "Orthopedics",
    floorLocation: "Block B · 1st Floor",
    is24x7: false,
    contactExtension: "2110",
    description: "Fractures, joint replacement, sports injury clinic.",
    staffRooms: [
      { id: 104, roomNumber: "B-110", type: "Staff Room" },
      { id: 105, roomNumber: "B-114", type: "Ward" },
    ],
  },
  {
    id: 3,
    name: "Pediatrics",
    floorLocation: "Block A · Ground Floor",
    is24x7: true,
    contactExtension: "2050",
    description: "Newborn care, vaccinations, child wellness.",
    staffRooms: [
      { id: 106, roomNumber: "A-005", type: "Staff Room" },
      { id: 107, roomNumber: "A-008", type: "Ward" },
    ],
  },
  {
    id: 4,
    name: "Emergency & Trauma",
    floorLocation: "Block C · Ground Floor",
    is24x7: true,
    contactExtension: "2000",
    description: "24/7 walk-in emergency care and ambulance bay.",
    staffRooms: [
      { id: 108, roomNumber: "C-001", type: "Staff Room" },
      { id: 109, roomNumber: "C-002", type: "Reception / CRM" },
      { id: 110, roomNumber: "C-004", type: "Diagnostic Lab" },
    ],
  },
  {
    id: 5,
    name: "Radiology",
    floorLocation: "Block B · Basement",
    is24x7: true,
    contactExtension: "2077",
    description: "CT, MRI, X-ray and ultrasound imaging.",
    staffRooms: [{ id: 111, roomNumber: "B-B01", type: "Diagnostic Lab" }],
  },
  {
    id: 6,
    name: "Administration & CRM",
    floorLocation: "Block A · 3rd Floor",
    is24x7: false,
    contactExtension: "2300",
    description: "Billing, patient records, and front-desk CRM.",
    staffRooms: [
      { id: 112, roomNumber: "A-310", type: "Admin Office" },
      { id: 113, roomNumber: "A-312", type: "Reception / CRM" },
    ],
  },
];

export const doctors = [
  { id: 1, name: "Dr. Ananya Rao", specialization: "Interventional Cardiologist", departmentId: 1, isAvailableNow: true, is24x7: true, shift: "24×7 Rotation", experienceYears: 12, qualification: "MD, DM Cardiology" },
  { id: 2, name: "Dr. Karthik Iyer", specialization: "Orthopedic Surgeon", departmentId: 2, isAvailableNow: false, is24x7: false, shift: "9:00 AM – 5:00 PM", experienceYears: 9, qualification: "MS Orthopedics" },
  { id: 3, name: "Dr. Fathima Sheikh", specialization: "Pediatrician", departmentId: 3, isAvailableNow: true, is24x7: false, shift: "8:00 AM – 8:00 PM", experienceYears: 7, qualification: "MD Pediatrics" },
  { id: 4, name: "Dr. Suresh Naidu", specialization: "Emergency Medicine", departmentId: 4, isAvailableNow: true, is24x7: true, shift: "24×7 Rotation", experienceYears: 15, qualification: "MD Emergency Medicine" },
  { id: 5, name: "Dr. Priya Menon", specialization: "Radiologist", departmentId: 5, isAvailableNow: true, is24x7: true, shift: "24×7 Rotation", experienceYears: 10, qualification: "MD Radiodiagnosis" },
  { id: 6, name: "Dr. Vikram Chatterjee", specialization: "Orthopedic Surgeon", departmentId: 2, isAvailableNow: false, is24x7: false, shift: "1:00 PM – 9:00 PM", experienceYears: 6, qualification: "MS Orthopedics" },
];

export const machines = [
  { id: 1, name: "MRI Scanner — 3T", departmentId: 5, status: "Operational", is24x7: true, lastMaintenance: "2026-07-20" },
  { id: 2, name: "CT Scanner — 128 Slice", departmentId: 5, status: "Operational", is24x7: true, lastMaintenance: "2026-07-28" },
  { id: 3, name: "Cath Lab — Angiography", departmentId: 1, status: "Operational", is24x7: true, lastMaintenance: "2026-08-01" },
  { id: 4, name: "ECG Machine (Portable)", departmentId: 1, status: "Maintenance", is24x7: false, lastMaintenance: "2026-08-10" },
  { id: 5, name: "Ventilator Unit #3", departmentId: 4, status: "Operational", is24x7: true, lastMaintenance: "2026-08-05" },
  { id: 6, name: "X-Ray Unit", departmentId: 5, status: "Operational", is24x7: true, lastMaintenance: "2026-07-15" },
  { id: 7, name: "Ultrasound System", departmentId: 3, status: "Out of Service", is24x7: false, lastMaintenance: "2026-06-30" },
];

export const medicines = [
  { id: 1, name: "Paracetamol 500mg", category: "Analgesic", stockQuantity: 4200, unit: "Tablets", reorderLevel: 500 },
  { id: 2, name: "Amoxicillin 250mg", category: "Antibiotic", stockQuantity: 180, unit: "Capsules", reorderLevel: 300 },
  { id: 3, name: "Insulin Glargine", category: "Hormone", stockQuantity: 60, unit: "Vials", reorderLevel: 50 },
  { id: 4, name: "Atorvastatin 10mg", category: "Cardiac", stockQuantity: 950, unit: "Tablets", reorderLevel: 400 },
  { id: 5, name: "Salbutamol Inhaler", category: "Respiratory", stockQuantity: 40, unit: "Units", reorderLevel: 60 },
];

export const appointments = [
  { id: 1, patientName: "Ravi Teja", doctorId: 1, departmentId: 1, mode: "Online", status: "Confirmed", scheduledAt: "2026-08-16T10:30:00" },
  { id: 2, patientName: "Lakshmi Devi", doctorId: 3, departmentId: 3, mode: "Offline", status: "Pending", scheduledAt: "2026-08-15T14:00:00" },
  { id: 3, patientName: "Mohammed Arif", doctorId: 4, departmentId: 4, mode: "Offline", status: "Completed", scheduledAt: "2026-08-15T09:15:00" },
  { id: 4, patientName: "Sneha Reddy", doctorId: 5, departmentId: 5, mode: "Online", status: "Confirmed", scheduledAt: "2026-08-17T11:00:00" },
];

export const patients = [
  { id: 1, name: "Ravi Teja", phone: "9876543210", email: "ravi@example.com", passwordHash: "demo" },
];

export const checkInLogs = [
  { id: 1, targetType: "Room", targetCode: "A-210", staffName: "Nurse Kavya", timestamp: "2026-08-15T08:02:00" },
  { id: 2, targetType: "Staff", targetCode: "STF-104", staffName: "Dr. Ananya Rao", timestamp: "2026-08-15T08:05:00" },
];

export const payments = [
  { id: 1, appointmentId: 1, patientName: "Ravi Teja", amount: 800, mode: "Online", status: "Paid", method: "UPI", createdAt: "2026-08-15T09:00:00" },
  { id: 2, appointmentId: 3, patientName: "Mohammed Arif", amount: 500, mode: "Offline", status: "Paid", method: "Cash", createdAt: "2026-08-15T09:20:00" },
];

export const healthPackages = [
  { id: 1, name: "Basic Full Body Checkup", price: 999, tests: 45, includes: "CBC, lipid profile, liver & kidney function, urine routine", fasting: true },
  { id: 2, name: "Cardiac Health Package", price: 2499, tests: 22, includes: "ECG, 2D Echo, lipid profile, TMT, cardiologist consult", fasting: true },
  { id: 3, name: "Women's Wellness Package", price: 1899, tests: 38, includes: "Thyroid, CBC, vitamin D & B12, mammography, pap smear", fasting: false },
  { id: 4, name: "Senior Citizen Package", price: 2199, tests: 52, includes: "Diabetes panel, bone density, cardiac screen, eye & ENT check", fasting: true },
];

export const quickServices = [
  { id: 1, name: "Ambulance", detail: "24×7 dispatch, avg. arrival 12 min", ext: "108 / 2000" },
  { id: 2, name: "Blood Bank", detail: "All blood groups, walk-in donation accepted", ext: "2210" },
  { id: 3, name: "Lab Test Booking", detail: "Home sample collection available", ext: "2077" },
  { id: 4, name: "Insurance Desk", detail: "Cashless claims processed on-site", ext: "2300" },
];

export const insurancePartners = [
  "Star Health", "HDFC ERGO", "ICICI Lombard", "Niva Bupa", "Care Health", "National Insurance", "Ayushman Bharat", "CGHS",
];

export const testimonials = [
  { id: 1, name: "Anitha K.", note: "Booked a cardiology slot online at midnight and was seen by 9 AM — the live availability was spot on.", rating: 5 },
  { id: 2, name: "Rahul M.", note: "Walked in for emergency care, no separate queue confusion between online and offline patients.", rating: 5 },
  { id: 3, name: "Deepa S.", note: "Used the medical store to reorder my mother's prescription without visiting the counter.", rating: 4 },
];

export const faqs = [
  { q: "Can I choose which doctor I see when booking online?", a: "Yes — filter by department or specialty, then pick a specific doctor, or leave it open to the next available one." },
  { q: "What happens if I walk in without an appointment?", a: "Register at reception; you're added to the same live queue as online bookings, just marked as a walk-in." },
  { q: "Is my payment information secure?", a: "Online payments are handed off to a licensed payment gateway in production — MediCore itself never stores card details." },
  { q: "Can I get medicines delivered, or only counter pickup?", a: "This build supports counter pickup after ordering through the medical store; delivery is a natural next feature to add." },
];

export const galleryFacilities = [
  { id: 1, name: "Main Reception & CRM Desk", tag: "Block A · Ground Floor" },
  { id: 2, name: "Cath Lab — Cardiology", tag: "Block A · 2nd Floor" },
  { id: 3, name: "MRI Suite — Radiology", tag: "Block B · Basement" },
  { id: 4, name: "Emergency Bay", tag: "Block C · Ground Floor" },
  { id: 5, name: "Pediatric Ward", tag: "Block A · Ground Floor" },
  { id: 6, name: "Pharmacy Counter", tag: "Block A · Ground Floor" },
];