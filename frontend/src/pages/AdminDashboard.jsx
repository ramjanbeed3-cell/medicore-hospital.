import { useEffect, useState } from "react";
import { Navigate, Link } from "react-router-dom";
import { Users, Activity, Pill, CalendarCheck } from "lucide-react";
import { api } from "../api/client";
import StatusBadge from "../components/StatusBadge";

const apptTone = { Confirmed: "live", Pending: "warn", Completed: "offline", Cancelled: "down" };
const machineTone = { Operational: "live", Maintenance: "warn", "Out of Service": "down" };

export default function AdminDashboard() {
  const token = localStorage.getItem("medicore_token");
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [machines, setMachines] = useState([]);
  const [medicines, setMedicines] = useState([]);

  useEffect(() => {
    api.getAppointments().then(setAppointments);
    api.getDoctors().then(setDoctors);
    api.getMachines().then(setMachines);
    api.getMedicines().then(setMedicines);
  }, []);

  if (!token) return <Navigate to="/admin/login" replace />;

  const doctorName = (id) => doctors.find((d) => d.id === id)?.name || "—";
  const lowStock = medicines.filter((m) => m.stockQuantity <= m.reorderLevel);

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl text-ink">Admin dashboard</h1>
          <p className="text-slate text-sm mt-1">Role: {localStorage.getItem("medicore_role") || "Staff"}</p>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/reception" className="text-sm font-semibold text-navy hover:text-mint">
            Reception Station →
          </Link>
          {localStorage.getItem("medicore_role") === "SuperAdmin" && (
            <Link to="/admin/staff" className="text-sm font-semibold text-navy hover:text-mint">
              Staff Accounts →
            </Link>
          )}
          <button
            onClick={() => { localStorage.clear(); window.location.href = "/"; }}
            className="text-sm font-semibold text-coral hover:underline"
          >
            Sign out
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        <StatCard icon={<CalendarCheck size={18} />} label="Appointments today" value={appointments.length} />
        <StatCard icon={<Users size={18} />} label="Doctors on record" value={doctors.length} />
        <StatCard icon={<Activity size={18} />} label="Machines flagged" value={machines.filter((m) => m.status !== "Operational").length} tone="warn" />
        <StatCard icon={<Pill size={18} />} label="Medicines low on stock" value={lowStock.length} tone="down" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mt-8">
        <Panel title="Appointment queue">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate text-xs uppercase tracking-wide border-b border-black/5">
                <th className="py-2 font-medium">Patient</th>
                <th className="py-2 font-medium">Doctor</th>
                <th className="py-2 font-medium">Mode</th>
                <th className="py-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((a) => (
                <tr key={a.id} className="border-b border-black/5 last:border-0">
                  <td className="py-2.5">{a.patientName}</td>
                  <td className="py-2.5 text-ink/70">{doctorName(a.doctorId)}</td>
                  <td className="py-2.5 text-ink/70">{a.mode}</td>
                  <td className="py-2.5"><StatusBadge tone={apptTone[a.status] || "offline"}>{a.status}</StatusBadge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>

        <Panel title="Equipment status">
          <ul className="flex flex-col gap-2.5">
            {machines.map((m) => (
              <li key={m.id} className="flex items-center justify-between text-sm">
                <span className="text-ink/80">{m.name}</span>
                <StatusBadge tone={machineTone[m.status] || "offline"}>{m.status}</StatusBadge>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Pharmacy stock" className="lg:col-span-2">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate text-xs uppercase tracking-wide border-b border-black/5">
                <th className="py-2 font-medium">Medicine</th>
                <th className="py-2 font-medium">Category</th>
                <th className="py-2 font-medium">Stock</th>
                <th className="py-2 font-medium">Reorder level</th>
                <th className="py-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {medicines.map((m) => (
                <tr key={m.id} className="border-b border-black/5 last:border-0">
                  <td className="py-2.5">{m.name}</td>
                  <td className="py-2.5 text-ink/70">{m.category}</td>
                  <td className="py-2.5 text-ink/70">{m.stockQuantity} {m.unit}</td>
                  <td className="py-2.5 text-ink/70">{m.reorderLevel} {m.unit}</td>
                  <td className="py-2.5">
                    {m.stockQuantity <= m.reorderLevel
                      ? <StatusBadge tone="down">Reorder now</StatusBadge>
                      : <StatusBadge tone="live">Sufficient</StatusBadge>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      </div>
    </div>
  );
}

function Panel({ title, children, className = "" }) {
  return (
    <div className={`bg-white border border-black/5 rounded-card p-5 ${className}`}>
      <p className="font-display text-lg text-ink mb-3">{title}</p>
      {children}
    </div>
  );
}

function StatCard({ icon, label, value, tone = "live" }) {
  const iconTone = { live: "text-mint", warn: "text-amber", down: "text-coral" };
  return (
    <div className="bg-white border border-black/5 rounded-card p-4">
      <div className={iconTone[tone]}>{icon}</div>
      <p className="font-display text-2xl text-ink mt-2 leading-none">{value}</p>
      <p className="text-slate text-xs mt-1.5">{label}</p>
    </div>
  );
}
