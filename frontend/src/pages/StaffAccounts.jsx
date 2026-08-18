import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { UserPlus, Trash2, ShieldCheck } from "lucide-react";
import { api } from "../api/client";

export default function StaffAccounts() {
  const isSuperAdmin = localStorage.getItem("medicore_role") === "SuperAdmin";
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ username: "", password: "", role: "Reception" });
  const [error, setError] = useState("");

  const load = () => api.getStaffUsers().then(setUsers);
  useEffect(() => { load(); }, []);

  const onCreate = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.createStaffUser(form);
      setForm({ username: "", password: "", role: "Reception" });
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const onDelete = async (id) => {
    await api.deleteStaffUser(id);
    load();
  };

  if (!isSuperAdmin) return <Navigate to="/admin" replace />;

  return (
    <div className="max-w-3xl mx-auto px-5 md:px-8 py-12">
      <h1 className="font-display text-3xl text-ink flex items-center gap-2">
        <ShieldCheck className="text-mint" /> Staff accounts
      </h1>
      <p className="text-slate mt-1 text-sm">
        Super Admin only. Create logins for reception and department-admin staff.
      </p>

      <form onSubmit={onCreate} className="mt-6 bg-white border border-black/5 rounded-card p-5 grid sm:grid-cols-4 gap-3 items-end">
        <label className="flex flex-col gap-1.5 text-sm sm:col-span-1">
          <span className="font-medium text-ink/80">Username</span>
          <input value={form.username} onChange={(e) => setForm((f) => ({ ...f, username: e.target.value }))} className="input" required />
        </label>
        <label className="flex flex-col gap-1.5 text-sm sm:col-span-1">
          <span className="font-medium text-ink/80">Password</span>
          <input type="password" value={form.password} onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))} className="input" required />
        </label>
        <label className="flex flex-col gap-1.5 text-sm sm:col-span-1">
          <span className="font-medium text-ink/80">Role</span>
          <select value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))} className="input">
            <option value="Reception">Reception</option>
            <option value="DepartmentAdmin">Department Admin</option>
            <option value="SuperAdmin">Super Admin</option>
          </select>
        </label>
        <button type="submit" className="sm:col-span-1 bg-navy text-white font-semibold rounded-md py-2.5 text-sm flex items-center justify-center gap-1.5">
          <UserPlus size={15} /> Add
        </button>
      </form>
      {error && <p className="text-coral text-sm mt-2">{error}</p>}

      <div className="mt-6 bg-white border border-black/5 rounded-card p-5">
        <p className="font-display text-lg text-ink mb-3">Current staff</p>
        <ul className="flex flex-col gap-2.5">
          {users.map((u) => (
            <li key={u.id} className="flex items-center justify-between text-sm border-b border-black/5 pb-2 last:border-0">
              <span className="text-ink/80">{u.username} <span className="text-slate">· {u.role}</span></span>
              {u.username !== "admin" && (
                <button onClick={() => onDelete(u.id)} className="text-coral hover:text-coral/70">
                  <Trash2 size={15} />
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
