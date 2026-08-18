import StatusBadge from "./StatusBadge";
import { Link } from "react-router-dom";

export default function DoctorCard({ doctor, departmentName }) {
  const initials = doctor.name
    .replace("Dr. ", "")
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <div className="bg-panel border border-black/5 rounded-card p-5 flex flex-col gap-3 hover:shadow-md hover:shadow-navy/5 transition-shadow">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-full bg-navy text-white flex items-center justify-center font-display text-sm shrink-0">
            {initials}
          </div>
          <div>
            <p className="font-display text-base text-ink leading-tight">{doctor.name}</p>
            <p className="text-sm text-slate">{doctor.specialization}</p>
          </div>
        </div>
        {doctor.isAvailableNow ? (
          <StatusBadge tone="live" pulse>Available now</StatusBadge>
        ) : (
          <StatusBadge tone="offline">Off shift</StatusBadge>
        )}
      </div>

      <dl className="grid grid-cols-2 gap-y-1 text-xs text-slate">
        <dt className="font-medium text-ink/70">Department</dt>
        <dd>{departmentName}</dd>
        <dt className="font-medium text-ink/70">Shift</dt>
        <dd>{doctor.shift}</dd>
        <dt className="font-medium text-ink/70">Experience</dt>
        <dd>{doctor.experienceYears} yrs · {doctor.qualification}</dd>
      </dl>

      <div className="flex gap-2 mt-1">
        {doctor.is24x7 && <StatusBadge tone="warn">24×7 dept.</StatusBadge>}
        <Link
          to={`/book?doctorId=${doctor.id}`}
          className="ml-auto text-sm font-semibold text-navy hover:text-mint transition-colors"
        >
          Book →
        </Link>
      </div>
    </div>
  );
}
