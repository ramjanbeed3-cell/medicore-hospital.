import { useEffect, useState } from "react";
import { MapPin, DoorOpen } from "lucide-react";
import { api } from "../api/client";
import StatusBadge from "../components/StatusBadge";

const machineTone = { Operational: "live", Maintenance: "warn", "Out of Service": "down" };

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const [machines, setMachines] = useState([]);

  useEffect(() => {
    api.getDepartments().then(setDepartments);
    api.getMachines().then(setMachines);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <h1 className="font-display text-3xl text-ink">Hospital architecture</h1>
      <p className="text-slate mt-1 text-sm max-w-2xl">
        Every department maps to a real floor, staff room, ward, and reception/CRM desk —
        along with the equipment installed there.
      </p>

      <div className="mt-8 flex flex-col gap-6">
        {departments.map((dept) => (
          <div key={dept.id} className="bg-white border border-black/5 rounded-card p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-xl text-ink">{dept.name}</h2>
                <p className="text-sm text-slate flex items-center gap-1.5 mt-1">
                  <MapPin size={14} /> {dept.floorLocation} · Ext. {dept.contactExtension}
                </p>
              </div>
              {dept.is24x7 ? (
                <StatusBadge tone="live">Open 24×7</StatusBadge>
              ) : (
                <StatusBadge tone="offline">Scheduled hours</StatusBadge>
              )}
            </div>
            <p className="text-sm text-ink/70 mt-3">{dept.description}</p>

            <div className="grid md:grid-cols-2 gap-6 mt-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate mb-2">Rooms in this department</p>
                <ul className="flex flex-col gap-1.5">
                  {dept.staffRooms.map((r) => (
                    <li key={r.id} className="flex items-center gap-2 text-sm text-ink/80">
                      <DoorOpen size={14} className="text-navy-light shrink-0" />
                      <span className="font-mono text-xs bg-canvas px-1.5 py-0.5 rounded">{r.roomNumber}</span>
                      {r.type}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate mb-2">Equipment</p>
                <ul className="flex flex-col gap-1.5">
                  {machines.filter((m) => m.departmentId === dept.id).map((m) => (
                    <li key={m.id} className="flex items-center justify-between text-sm text-ink/80">
                      <span>{m.name}</span>
                      <StatusBadge tone={machineTone[m.status] || "offline"}>{m.status}</StatusBadge>
                    </li>
                  ))}
                  {machines.filter((m) => m.departmentId === dept.id).length === 0 && (
                    <li className="text-sm text-slate">No dedicated equipment logged.</li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
