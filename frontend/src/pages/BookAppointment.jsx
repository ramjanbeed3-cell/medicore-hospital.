import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2, Globe, Building } from "lucide-react";
import { api } from "../api/client";

export default function BookAppointment() {
  const [searchParams] = useSearchParams();
  const [departments, setDepartments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [mode, setMode] = useState("Online");
  const [submitted, setSubmitted] = useState(null);
  const [form, setForm] = useState({
    patientName: "",
    phone: "",
    departmentId: "",
    doctorId: searchParams.get("doctorId") || "",
    scheduledAt: "",
    symptoms: "",
  });

  useEffect(() => {
    api.getDepartments().then(setDepartments);
    api.getDoctors().then(setDoctors);
  }, []);

  const filteredDoctors = form.departmentId
    ? doctors.filter((d) => d.departmentId === Number(form.departmentId))
    : doctors;

  const onSubmit = async (e) => {
    e.preventDefault();
    const result = await api.createAppointment({ ...form, mode });
    setSubmitted(result);
  };

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto px-5 py-24 text-center">
        <CheckCircle2 className="mx-auto text-mint" size={44} />
        <h1 className="font-display text-2xl text-ink mt-4">
          {mode === "Online" ? "Appointment requested" : "Walk-in registered"}
        </h1>
        <p className="text-slate text-sm mt-2">
          Reference #{submitted.id} · Status: {submitted.status}. {mode === "Online"
            ? "You'll get a confirmation once the front desk approves the slot."
            : "Please proceed to the reception desk for your token number."}
        </p>
        <button
          onClick={() => { setSubmitted(null); setForm({ patientName: "", phone: "", departmentId: "", doctorId: "", scheduledAt: "", symptoms: "" }); }}
          className="mt-6 text-sm font-semibold text-navy hover:text-mint"
        >
          Book another appointment
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-5 md:px-8 py-12">
      <h1 className="font-display text-3xl text-ink">Book an appointment</h1>
      <p className="text-slate mt-1 text-sm">Choose online scheduling or register as a walk-in — both go to the same live queue.</p>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <button
          onClick={() => setMode("Online")}
          className={`flex items-center gap-2 justify-center rounded-card border py-3 text-sm font-semibold transition-colors ${
            mode === "Online" ? "bg-navy text-white border-navy" : "border-black/10 text-ink/70"
          }`}
        >
          <Globe size={16} /> Online booking
        </button>
        <button
          onClick={() => setMode("Offline")}
          className={`flex items-center gap-2 justify-center rounded-card border py-3 text-sm font-semibold transition-colors ${
            mode === "Offline" ? "bg-navy text-white border-navy" : "border-black/10 text-ink/70"
          }`}
        >
          <Building size={16} /> Walk-in / offline
        </button>
      </div>

      <form onSubmit={onSubmit} className="mt-6 bg-white border border-black/5 rounded-card p-6 flex flex-col gap-4">
        <Field label="Patient name">
          <input
            required
            value={form.patientName}
            onChange={(e) => setForm((f) => ({ ...f, patientName: e.target.value }))}
            className="input"
          />
        </Field>

        <Field label="Phone number">
          <input
            required
            value={form.phone}
            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
            className="input"
          />
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Department">
            <select
              value={form.departmentId}
              onChange={(e) => setForm((f) => ({ ...f, departmentId: e.target.value, doctorId: "" }))}
              className="input"
            >
              <option value="">Any</option>
              {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
          </Field>
          <Field label="Doctor">
            <select
              value={form.doctorId}
              onChange={(e) => setForm((f) => ({ ...f, doctorId: e.target.value }))}
              className="input"
            >
              <option value="">Any available doctor</option>
              {filteredDoctors.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
          </Field>
        </div>

        {mode === "Online" && (
          <Field label="Preferred date & time">
            <input
              type="datetime-local"
              required
              value={form.scheduledAt}
              onChange={(e) => setForm((f) => ({ ...f, scheduledAt: e.target.value }))}
              className="input"
            />
          </Field>
        )}

        <Field label="Symptoms / reason for visit">
          <textarea
            rows={3}
            value={form.symptoms}
            onChange={(e) => setForm((f) => ({ ...f, symptoms: e.target.value }))}
            className="input resize-none"
          />
        </Field>

        <button
          type="submit"
          className="mt-2 bg-mint text-navy-dark font-semibold rounded-md py-3 text-sm hover:bg-mint/90 transition-colors"
        >
          {mode === "Online" ? "Request appointment" : "Register walk-in"}
        </button>
      </form>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="flex flex-col gap-1.5 text-sm text-ink/80">
      <span className="font-medium">{label}</span>
      {children}
    </label>
  );
}
