// Central API client.
//
// While the ASP.NET Core backend (see /backend) is being stood up, this
// resolves against the mock data so every page is fully browsable.
// Once the API is running, set VITE_API_BASE_URL in a .env file and
// flip USE_MOCK to false — no page component needs to change, since the
// mock functions return data shaped exactly like the real endpoints.

import {
  departments,
  doctors,
  machines,
  medicines,
  appointments as mockAppointments,
  galleryFacilities,
  patients as mockPatients,
  checkInLogs as mockCheckInLogs,
  payments as mockPayments,
} from "../data/mockData";

const USE_MOCK = true;
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://localhost:5001/api";

const delay = (ms = 250) => new Promise((res) => setTimeout(res, ms));

async function request(path, options = {}) {
  const token = localStorage.getItem("medicore_token");
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  if (!res.ok) throw new Error(`API error ${res.status}: ${await res.text()}`);
  return res.json();
}

export const api = {
  // GET /api/departments
  async getDepartments() {
    if (USE_MOCK) { await delay(); return departments; }
    return request("/departments");
  },

  // GET /api/doctors?departmentId=&specialization=&availableNow=&is24x7=
  async getDoctors(filters = {}) {
    if (USE_MOCK) {
      await delay();
      return doctors.filter((d) => {
        if (filters.departmentId && d.departmentId !== Number(filters.departmentId)) return false;
        if (filters.availableNow && !d.isAvailableNow) return false;
        if (filters.is24x7 && !d.is24x7) return false;
        if (filters.search) {
          const q = filters.search.toLowerCase();
          if (!d.name.toLowerCase().includes(q) && !d.specialization.toLowerCase().includes(q)) return false;
        }
        return true;
      });
    }
    const qs = new URLSearchParams(filters).toString();
    return request(`/doctors?${qs}`);
  },

  // GET /api/machines?departmentId=&status=
  async getMachines(filters = {}) {
    if (USE_MOCK) {
      await delay();
      return machines.filter((m) => {
        if (filters.departmentId && m.departmentId !== Number(filters.departmentId)) return false;
        if (filters.status && m.status !== filters.status) return false;
        return true;
      });
    }
    const qs = new URLSearchParams(filters).toString();
    return request(`/machines?${qs}`);
  },

  // GET /api/pharmacy/medicines
  async getMedicines() {
    if (USE_MOCK) { await delay(); return medicines; }
    return request("/pharmacy/medicines");
  },

  // GET /api/appointments (admin/reception)
  async getAppointments() {
    if (USE_MOCK) { await delay(); return mockAppointments; }
    return request("/appointments");
  },

  // POST /api/appointments  { patientName, phone, doctorId, mode, scheduledAt, symptoms }
  async createAppointment(payload) {
    if (USE_MOCK) {
      await delay(400);
      return { id: Math.floor(Math.random() * 10000), status: "Pending", ...payload };
    }
    return request("/appointments", { method: "POST", body: JSON.stringify(payload) });
  },

  // GET /api/gallery
  async getGallery() {
    if (USE_MOCK) { await delay(); return galleryFacilities; }
    return request("/gallery");
  },

  // POST /api/auth/login  { username, password } -> { token, role }
  async login(username, password) {
    if (USE_MOCK) {
      await delay(400);
      if (username === "admin" && password === "admin123") {
        return { token: "mock-jwt-token", role: "SuperAdmin", username };
      }
      throw new Error("Invalid username or password");
    }
    return request("/auth/login", { method: "POST", body: JSON.stringify({ username, password }) });
  },

  async getStaffUsers() {
    if (USE_MOCK) {
      await delay();
      return [{ id: 1, username: "admin", role: "SuperAdmin", departmentId: null }];
    }
    return request("/staff-users");
  },

  async createStaffUser(payload) {
    if (USE_MOCK) {
      await delay(400);
      return { id: Math.floor(Math.random() * 10000), ...payload };
    }
    return request("/staff-users", { method: "POST", body: JSON.stringify(payload) });
  },

  async deleteStaffUser(id) {
    if (USE_MOCK) { await delay(300); return true; }
    return request(`/staff-users/${id}`, { method: "DELETE" });
  },

  // ---- Patient account (missing piece #1: patient login/signup) ----
  // POST /api/patients/register  { name, phone, email, password } -> { token }
  async patientRegister(payload) {
    if (USE_MOCK) {
      await delay(400);
      if (mockPatients.some((p) => p.phone === payload.phone)) {
        throw new Error("An account with this phone number already exists");
      }
      return { token: "mock-patient-jwt", patientId: mockPatients.length + 1, name: payload.name };
    }
    return request("/patients/register", { method: "POST", body: JSON.stringify(payload) });
  },

  // POST /api/patients/login  { phone, password } -> { token }
  async patientLogin(phone, password) {
    if (USE_MOCK) {
      await delay(400);
      const found = mockPatients.find((p) => p.phone === phone);
      if (!found) throw new Error("No account found for this phone number");
      if (password !== found.passwordHash) throw new Error("Incorrect password");
      return { token: "mock-patient-jwt", patientId: found.id, name: found.name };
    }
    return request("/patients/login", { method: "POST", body: JSON.stringify({ phone, password }) });
  },

  // ---- Reception check-in station (missing piece #2: room/staff scan + photo) ----
  // POST /api/checkin  { targetType: "Room"|"Staff", targetCode, staffName, photoDataUrl }
  async submitCheckIn(payload) {
    if (USE_MOCK) {
      await delay(300);
      return { id: Math.floor(Math.random() * 10000), timestamp: new Date().toISOString(), ...payload };
    }
    return request("/checkin", { method: "POST", body: JSON.stringify(payload) });
  },

  async getCheckInLogs() {
    if (USE_MOCK) { await delay(); return mockCheckInLogs; }
    return request("/checkin");
  },

  // ---- Medical store / e-pharmacy for patients (missing piece #3) ----
  // Patient-facing view of the same medicine catalog the staff pharmacy uses.
  async getMedicalStoreCatalog() {
    if (USE_MOCK) { await delay(); return medicines; }
    return request("/pharmacy/medicines");
  },

  // POST /api/pharmacy/order  { patientPhone, items: [{medicineId, quantity}] }
  async placeMedicalStoreOrder(payload) {
    if (USE_MOCK) {
      await delay(400);
      return { orderId: Math.floor(Math.random() * 10000), status: "Confirmed", ...payload };
    }
    return request("/pharmacy/order", { method: "POST", body: JSON.stringify(payload) });
  },

  // ---- Payments — online + offline (missing piece #4) ----
  // POST /api/payments  { appointmentId, amount, mode: "Online"|"Offline", method }
  async createPayment(payload) {
    if (USE_MOCK) {
      await delay(500);
      return { id: Math.floor(Math.random() * 10000), status: "Paid", createdAt: new Date().toISOString(), ...payload };
    }
    return request("/payments", { method: "POST", body: JSON.stringify(payload) });
  },

  async getPayments() {
    if (USE_MOCK) { await delay(); return mockPayments; }
    return request("/payments");
  },

  // ---- Video consultation (missing piece #5) ----
  // POST /api/appointments/{id}/video-session -> { roomUrl }
  // Real implementation would call a provider (Twilio, Agora, Daily.co) server-side
  // and return a joinable room URL/token — this returns a mock room id so the
  // frontend flow is complete and swappable later.
  async createVideoSession(appointmentId) {
    if (USE_MOCK) {
      await delay(500);
      return { roomId: `medicore-${appointmentId}-${Date.now().toString(36)}` };
    }
    return request(`/appointments/${appointmentId}/video-session`, { method: "POST" });
  },
};
