import { Link } from "react-router-dom";
import { Activity, Phone, MapPin, Mail, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white/60 mt-24">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-14 grid sm:grid-cols-2 md:grid-cols-5 gap-10">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 text-white mb-3">
            <Activity className="h-5 w-5 text-mint" />
            <span className="font-display text-lg">MediCore</span>
          </div>
          <p className="text-sm leading-relaxed">
            Real-time hospital management — live doctor availability, department
            status, and a shared queue for online and walk-in patients.
          </p>
        </div>

        <div>
          <p className="text-white text-sm font-semibold mb-3">Patients</p>
          <ul className="flex flex-col gap-2 text-sm">
            <li><Link to="/doctors" className="hover:text-white">Find a doctor</Link></li>
            <li><Link to="/book" className="hover:text-white">Book an appointment</Link></li>
            <li><Link to="/pharmacy" className="hover:text-white">Medical store</Link></li>
            <li><Link to="/pay" className="hover:text-white">Payments</Link></li>
            <li><Link to="/patient/login" className="hover:text-white">Patient login</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-white text-sm font-semibold mb-3">Hospital</p>
          <ul className="flex flex-col gap-2 text-sm">
            <li><Link to="/departments" className="hover:text-white">Departments & architecture</Link></li>
            <li><Link to="/gallery" className="hover:text-white">Facility gallery</Link></li>
            <li><Link to="/admin/login" className="hover:text-white">Staff login</Link></li>
            <li><Link to="/reception" className="hover:text-white">Reception station</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-white text-sm font-semibold mb-3">Legal</p>
          <ul className="flex flex-col gap-2 text-sm">
            <li><Link to="/privacy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-white">Terms of Service</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-white text-sm font-semibold mb-3">Contact</p>
          <ul className="flex flex-col gap-2.5 text-sm">
            <li className="flex items-center gap-2"><Phone size={14} /> Emergency: Ext. 2000</li>
            <li className="flex items-center gap-2"><Clock size={14} /> Emergency & Trauma: Open 24×7</li>
            <li className="flex items-center gap-2"><MapPin size={14} /> Block C, Ground Floor, Main Campus</li>
            <li className="flex items-center gap-2">
              <Mail size={14} />
              <a href="mailto:ramjanbeed3@gmail.com" className="hover:text-white">ramjanbeed3@gmail.com</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs">
          <p>© 2026 MediCore Hospital & Healthcare Management. Demo project — not a real hospital.</p>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="hover:text-white">Privacy</Link>
            <Link to="/terms" className="hover:text-white">Terms</Link>
            <span>For real emergencies, call your local emergency number immediately.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
