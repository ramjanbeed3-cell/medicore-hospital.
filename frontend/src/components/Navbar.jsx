import { NavLink, Link } from "react-router-dom";
import { Activity, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { to: "/", label: "Home" },
  { to: "/doctors", label: "Doctors" },
  { to: "/departments", label: "Departments" },
  { to: "/gallery", label: "Facilities" },
  { to: "/book", label: "Book Appointment" },
  { to: "/pharmacy", label: "Medical Store" },
  { to: "/pay", label: "Payments" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const isStaff = Boolean(localStorage.getItem("medicore_token"));

  return (
    <header className="sticky top-0 z-40 bg-navy/95 backdrop-blur border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-white">
          <span className="relative flex h-6 w-6 items-center justify-center">
            <Activity className="h-5 w-5 text-mint" strokeWidth={2.5} />
          </span>
          <span className="font-display text-lg tracking-tight">MediCore</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `px-3 py-2 text-sm rounded-md transition-colors ${
                  isActive ? "text-white bg-white/10" : "text-white/70 hover:text-white hover:bg-white/5"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/patient/login"
            className="px-3 py-2 text-sm rounded-md text-white/70 hover:text-white hover:bg-white/5 transition-colors"
          >
            Patient Login
          </Link>

          {isStaff ? (
            <NavLink
              to="/reception"
              className={({ isActive }) =>
                `ml-2 px-4 py-2 text-sm rounded-md bg-mint text-navy-dark font-semibold hover:bg-mint/90 transition-colors ${
                  isActive ? "ring-2 ring-white/40" : ""
                }`
              }
            >
              Reception Station
            </NavLink>
          ) : (
            <Link
              to="/admin/login"
              className="ml-2 px-4 py-2 text-sm rounded-md bg-mint text-navy-dark font-semibold hover:bg-mint/90 transition-colors"
            >
              Staff Login
            </Link>
          )}
        </nav>

        <button
          className="md:hidden text-white p-2"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav className="md:hidden border-t border-white/10 bg-navy px-5 py-3 flex flex-col gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `px-3 py-2.5 text-sm rounded-md ${isActive ? "text-white bg-white/10" : "text-white/70"}`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/patient/login"
            onClick={() => setOpen(false)}
            className="px-3 py-2.5 text-sm rounded-md text-white/70"
          >
            Patient Login
          </Link>
          <Link
            to={isStaff ? "/reception" : "/admin/login"}
            onClick={() => setOpen(false)}
            className="mt-1 px-3 py-2.5 text-sm rounded-md bg-mint text-navy-dark font-semibold text-center"
          >
            {isStaff ? "Reception Station" : "Staff Login"}
          </Link>
        </nav>
      )}
    </header>
  );
}