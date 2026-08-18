import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { api } from "../api/client";
import DoctorCard from "../components/DoctorCard";

export default function Doctors() {
  const [departments, setDepartments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ search: "", departmentId: "", availableNow: false, is24x7: false });

  useEffect(() => {
    api.getDepartments().then(setDepartments);
  }, []);

  useEffect(() => {
    setLoading(true);
    api.getDoctors(filters).then((d) => {
      setDoctors(d);
      setLoading(false);
    });
  }, [filters]);

  const deptName = (id) => departments.find((d) => d.id === id)?.name || "";

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <h1 className="font-display text-3xl text-ink">Find a doctor</h1>
      <p className="text-slate mt-1 text-sm">Filter by department, live availability, or 24×7 coverage.</p>

      <div className="mt-6 bg-white border border-black/5 rounded-card p-4 flex flex-wrap gap-3 items-center">
        <div className="flex items-center gap-2 border border-black/10 rounded-md px-3 py-2 flex-1 min-w-[220px]">
          <Search size={16} className="text-slate" />
          <input
            type="text"
            placeholder="Search by name or specialization"
            value={filters.search}
            onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
            className="w-full text-sm outline-none"
          />
        </div>

        <select
          value={filters.departmentId}
          onChange={(e) => setFilters((f) => ({ ...f, departmentId: e.target.value }))}
          className="border border-black/10 rounded-md px-3 py-2 text-sm"
        >
          <option value="">All departments</option>
          {departments.map((d) => (
            <option key={d.id} value={d.id}>{d.name}</option>
          ))}
        </select>

        <label className="flex items-center gap-2 text-sm text-ink/80">
          <input
            type="checkbox"
            checked={filters.availableNow}
            onChange={(e) => setFilters((f) => ({ ...f, availableNow: e.target.checked }))}
            className="accent-mint"
          />
          Available now
        </label>

        <label className="flex items-center gap-2 text-sm text-ink/80">
          <input
            type="checkbox"
            checked={filters.is24x7}
            onChange={(e) => setFilters((f) => ({ ...f, is24x7: e.target.checked }))}
            className="accent-mint"
          />
          24×7 department
        </label>
      </div>

      <div className="mt-6">
        {loading ? (
          <p className="text-slate text-sm">Loading doctors…</p>
        ) : doctors.length === 0 ? (
          <p className="text-slate text-sm">No doctors match these filters.</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-5">
            {doctors.map((doc) => (
              <DoctorCard key={doc.id} doctor={doc} departmentName={deptName(doc.departmentId)} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
