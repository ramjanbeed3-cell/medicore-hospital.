import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarClock, ShieldCheck, Stethoscope, Building2, ArrowRight,
  HeartPulse, Bone, Baby, Siren, ScanLine, Pill, Video, CreditCard, QrCode,
  Ambulance, Droplet, FlaskConical, FileCheck2, Star, BadgeCheck,
} from "lucide-react";
import { api } from "../api/client";
import { healthPackages, quickServices, insurancePartners, testimonials, faqs } from "../data/mockData";
import LiveStatusStrip from "../components/LiveStatusStrip";
import DoctorCard from "../components/DoctorCard";
import StatusBadge from "../components/StatusBadge";
import DoctorIllustration from "../components/illustrations/DoctorIllustration";
import RoomIllustration from "../components/illustrations/RoomIllustration";
import MedicalIllustration from "../components/illustrations/MedicalIllustration";
import AppointmentIllustration from "../components/illustrations/AppointmentIllustration";
import {
  waitingRoomImg, pediatricExamImg, teamHallwayImg,
  receptionConsultImg, staffCollaborationImg, pharmacyCounterImg,
} from "../data/photos";

const specialties = [
  { icon: <HeartPulse size={20} />, label: "Cardiology", desc: "Heart & vascular care, angiography" },
  { icon: <Bone size={20} />, label: "Orthopedics", desc: "Fractures, joint replacement" },
  { icon: <Baby size={20} />, label: "Pediatrics", desc: "Newborn care, vaccinations" },
  { icon: <Siren size={20} />, label: "Emergency", desc: "24×7 trauma & walk-in care" },
  { icon: <ScanLine size={20} />, label: "Radiology", desc: "CT, MRI, X-ray, ultrasound" },
];

const services = [
  { icon: <CalendarClock size={18} />, title: "Online & walk-in booking", desc: "Book from home or register at the desk — both hit the same live queue.", to: "/book" },
  { icon: <Video size={18} />, title: "Video consultation", desc: "Talk to a doctor remotely for follow-ups and minor concerns.", to: "/doctors" },
  { icon: <Pill size={18} />, title: "Medical store", desc: "Order medicines from the in-house pharmacy for counter pickup.", to: "/pharmacy" },
  { icon: <CreditCard size={18} />, title: "Online & offline payment", desc: "Pay UPI/card ahead of time, or settle cash at the counter.", to: "/pay" },
  { icon: <QrCode size={18} />, title: "QR check-in", desc: "Reception scans room and staff badges for fast, logged access.", to: "/reception" },
  { icon: <Building2 size={18} />, title: "Hospital architecture", desc: "See every floor, ward, lab, and the CRM/reception desk.", to: "/departments" },
];

const quickServiceIcons = {
  Ambulance: <Ambulance size={20} />,
  "Blood Bank": <Droplet size={20} />,
  "Lab Test Booking": <FlaskConical size={20} />,
  "Insurance Desk": <FileCheck2 size={20} />,
};

const showcase = [
  { Illustration: DoctorIllustration, title: "Our care team", desc: "Verified specialists across every department, with live shift status.", to: "/doctors" },
  { Illustration: RoomIllustration, title: "Every room, mapped", desc: "Wards, labs, and staff rooms tied to a real floor and door number.", to: "/departments" },
  { Illustration: MedicalIllustration, title: "In-house pharmacy", desc: "Order medicines online or collect them at the counter.", to: "/pharmacy" },
  { Illustration: AppointmentIllustration, title: "One shared calendar", desc: "Online bookings and walk-ins land on the same live queue.", to: "/book" },
];

export default function Home() {
  const [departments, setDepartments] = useState([]);
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    api.getDepartments().then(setDepartments);
    api.getDoctors({ availableNow: true }).then((d) => setDoctors(d.slice(0, 3)));
  }, []);

  const deptName = (id) => departments.find((d) => d.id === id)?.name || "";
  const liveCount = doctors.length;
  const dept24x7 = departments.filter((d) => d.is24x7).length;

  return (
    <div>
      {/* Hero */}
      <section className="bg-navy text-white">
        <div className="max-w-7xl mx-auto px-5 md:px-8 pt-14 pb-10">
          <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-10 items-start">
            <div>
              <StatusBadge tone="live" pulse>
                Live hospital status board
              </StatusBadge>
              <h1 className="font-display text-4xl md:text-5xl leading-[1.08] mt-4 max-w-xl">
                See who's available before you leave the house.
              </h1>
              <p className="text-white/70 mt-4 max-w-lg text-[15px] leading-relaxed">
                MediCore shows real-time doctor availability, department hours, and
                equipment status across the hospital — so you can book with
                confidence, online or at the front desk. One platform covers
                appointments, video consults, the pharmacy, and payments.
              </p>
              <div className="flex flex-wrap gap-3 mt-7">
                <Link
                  to="/book"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-mint text-navy-dark font-semibold text-sm hover:bg-mint/90 transition-colors"
                >
                  <CalendarClock size={16} /> Book an appointment
                </Link>
                <Link
                  to="/doctors"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-white/20 text-white text-sm hover:bg-white/5 transition-colors"
                >
                  <Stethoscope size={16} /> View live doctor list
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <StatCard icon={<Stethoscope size={18} />} label="Available right now" value={liveCount} />
              <StatCard icon={<Building2 size={18} />} label="24×7 departments" value={dept24x7} />
              <StatCard icon={<ShieldCheck size={18} />} label="Total departments" value={departments.length} />
              <StatCard icon={<CalendarClock size={18} />} label="Booking modes" value="Online + Walk-in" small />
            </div>
          </div>

          <div className="mt-10">
            <p className="text-white/50 text-xs uppercase tracking-wide font-mono mb-2">
              Department pulse — updated live
            </p>
            {departments.length > 0 && <LiveStatusStrip departments={departments} />}
          </div>
        </div>
      </section>

      {/* Real photo: live queue display in the waiting room */}
      <section className="bg-navy-dark">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-14 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <img
              src={waitingRoomImg}
              alt="Waiting room with a live queue display board showing doctor photos and token numbers"
              className="rounded-card w-full h-auto object-cover"
            />
          </div>
          <div className="text-white">
            <StatusBadge tone="live" pulse>Now streaming to every waiting room</StatusBadge>
            <h2 className="font-display text-2xl md:text-3xl mt-4">
              The same live board you see online, right on the wall.
            </h2>
            <p className="text-white/70 mt-3 text-sm leading-relaxed max-w-md">
              Every waiting room runs a display synced to the same schedule as the
              website — doctor photos, current token number, and estimated wait,
              updated the moment reception moves the queue. Patients who booked
              online and walk-ins both see themselves on the same board.
            </p>
            <ul className="mt-5 flex flex-col gap-2 text-sm text-white/80">
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-mint" /> Doctor photo + name shown as they call the next token</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-mint" /> Token number and time synced with the online queue</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-mint" /> No separate line for online vs. walk-in patients</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Specialties strip */}
      <section className="border-b border-black/5 bg-white">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {specialties.map((s) => (
            <div key={s.label} className="flex flex-col items-center text-center gap-2 px-2">
              <div className="h-10 w-10 rounded-full bg-mint-light text-navy flex items-center justify-center">
                {s.icon}
              </div>
              <p className="text-sm font-semibold text-ink">{s.label}</p>
              <p className="text-xs text-slate">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Real photo: the care team, in the building */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-14">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <img
            src={teamHallwayImg}
            alt="A team of doctors and nurses walking together through a hospital corridor"
            className="rounded-card w-full h-auto object-cover"
          />
          <div>
            <StatusBadge tone="live" pulse>On shift right now</StatusBadge>
            <h2 className="font-display text-2xl md:text-3xl text-ink mt-4">
              Meet the team you'll actually see.
            </h2>
            <p className="text-slate mt-3 text-sm leading-relaxed max-w-md">
              Doctors and nurses move between departments as one team, not
              silos — so a cardiology consult, a nursing handoff, or a quick
              second opinion from radiology all happen in the same walk down
              the hall.
            </p>
            <Link to="/doctors" className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-mint mt-5">
              Meet the doctors on duty <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Illustrated showcase — staff, rooms, pharmacy, appointments */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-14">
        <h2 className="font-display text-2xl text-ink mb-2">See MediCore</h2>
        <p className="text-slate text-sm mb-6 max-w-2xl">
          Original illustrations, not stock photos — swap these for real photography of your team and facility whenever you're ready.
        </p>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
          {showcase.map(({ Illustration, title, desc, to }) => (
            <Link
              key={title}
              to={to}
              className="group bg-white border border-black/5 rounded-card p-5 flex flex-col items-center text-center hover:border-mint/40 hover:shadow-sm transition-all"
            >
              <Illustration className="w-28 h-28" />
              <p className="font-display text-base text-ink mt-3">{title}</p>
              <p className="text-xs text-slate mt-1">{desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* What MediCore covers */}
      <section className="bg-white border-y border-black/5">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-14">
          <h2 className="font-display text-2xl text-ink mb-2">Everything under one roof</h2>
          <p className="text-slate text-sm mb-6 max-w-2xl">
            From the moment you book to the moment you pick up medicine, it's one connected system — for patients and for staff.
          </p>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {services.map((s) => (
              <Link
                key={s.title}
                to={s.to}
                className="group bg-canvas border border-black/5 rounded-card p-5 hover:border-mint/40 hover:shadow-sm transition-all"
              >
                <div className="h-9 w-9 rounded-md bg-navy text-mint flex items-center justify-center mb-3">
                  {s.icon}
                </div>
                <p className="font-display text-base text-ink">{s.title}</p>
                <p className="text-sm text-slate mt-1">{s.desc}</p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-navy mt-3 group-hover:text-mint">
                  Open <ArrowRight size={12} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Available now */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-14">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl text-ink">Available now</h2>
          <Link to="/doctors" className="text-sm font-semibold text-navy hover:text-mint flex items-center gap-1">
            All doctors <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {doctors.map((doc) => (
            <DoctorCard key={doc.id} doctor={doc} departmentName={deptName(doc.departmentId)} />
          ))}
        </div>
      </section>

      {/* Real photo: pediatric care, family-friendly */}
      <section className="bg-white border-y border-black/5">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-14 grid md:grid-cols-2 gap-10 items-center">
          <div className="order-2 md:order-1">
            <StatusBadge tone="live">Pediatrics · Ground Floor, Block A</StatusBadge>
            <h2 className="font-display text-2xl md:text-3xl text-ink mt-4">
              Exams built around the child, not just the chart.
            </h2>
            <p className="text-slate mt-3 text-sm leading-relaxed max-w-md">
              Parents stay in the room for the whole visit. Our pediatric team talks
              patients through each step — stethoscope included — so a check-up
              feels calm instead of clinical, for both the child and the parent
              watching.
            </p>
            <Link
              to="/doctors"
              className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-mint mt-5"
            >
              See pediatric doctors on duty <ArrowRight size={14} />
            </Link>
          </div>
          <div className="order-1 md:order-2">
            <img
              src={pediatricExamImg}
              alt="Pediatrician examining a child with the parent present in the exam room"
              className="rounded-card w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white border-y border-black/5">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-14">
          <h2 className="font-display text-2xl text-ink mb-6">How booking works</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { step: "1", title: "Find a doctor", desc: "Filter by department, specialty, or who's live right now." },
              { step: "2", title: "Book or walk in", desc: "Reserve a slot online, or register at reception when you arrive." },
              { step: "3", title: "Visit or video call", desc: "See your doctor in person, or join a video consultation from home." },
            ].map((s) => (
              <div key={s.step} className="flex gap-4">
                <span className="font-display text-2xl text-mint shrink-0">{s.step}</span>
                <div>
                  <p className="font-semibold text-ink">{s.title}</p>
                  <p className="text-sm text-slate mt-1">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real photo: consultation backed by digital records */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-14">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <StatusBadge tone="offline">Consultation & CRM</StatusBadge>
            <h2 className="font-display text-2xl md:text-3xl text-ink mt-4">
              Your record follows you into the room.
            </h2>
            <p className="text-slate mt-3 text-sm leading-relaxed max-w-md">
              When a doctor and nurse sit down with you, they're already looking
              at your history on a tablet — not flipping through paper. The same
              system that runs the front-desk CRM and the lab behind them keeps
              your visit connected end to end.
            </p>
          </div>
          <img
            src={receptionConsultImg}
            alt="A doctor and nurse consulting with a patient using a tablet, with a lab visible in the background"
            className="rounded-card w-full h-auto object-cover"
          />
        </div>
      </section>

      {/* Departments at a glance */}
      <section>
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-14">
          <h2 className="font-display text-2xl text-ink mb-6">Hospital at a glance</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {departments.map((d) => (
              <div key={d.id} className="border border-black/5 rounded-card p-5 bg-white">
                <div className="flex items-start justify-between">
                  <p className="font-display text-lg text-ink">{d.name}</p>
                  {d.is24x7 ? (
                    <StatusBadge tone="live">24×7</StatusBadge>
                  ) : (
                    <StatusBadge tone="offline">Scheduled hours</StatusBadge>
                  )}
                </div>
                <p className="text-sm text-slate mt-1">{d.floorLocation}</p>
                <p className="text-sm text-ink/70 mt-2">{d.description}</p>
              </div>
            ))}
          </div>
          <Link
            to="/departments"
            className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-mint mt-6"
          >
            View full hospital architecture <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* Real photo: staff double-checking together */}
      <section className="bg-white border-y border-black/5">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-14 grid md:grid-cols-2 gap-10 items-center">
          <img
            src={staffCollaborationImg}
            alt="A nurse and a senior doctor reviewing a case together on a laptop"
            className="rounded-card w-full h-auto object-cover order-1"
          />
          <div className="order-2">
            <StatusBadge tone="live">Second opinions, built in</StatusBadge>
            <h2 className="font-display text-2xl md:text-3xl text-ink mt-4">
              Cases get a second set of eyes before they're closed.
            </h2>
            <p className="text-slate mt-3 text-sm leading-relaxed max-w-md">
              Senior staff review flagged cases with the treating nurse or
              doctor directly, on the same records shown in your consultation —
              not a separate paper trail that lags behind.
            </p>
          </div>
        </div>
      </section>

      {/* Quick services — the things people actually search a hospital site for */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pt-14">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
          {quickServices.map((s) => (
            <div key={s.id} className="bg-navy text-white rounded-card p-5 flex flex-col gap-2">
              <div className="text-mint">{quickServiceIcons[s.name]}</div>
              <p className="font-display text-base">{s.name}</p>
              <p className="text-xs text-white/60">{s.detail}</p>
              <p className="text-xs font-mono text-mint mt-1">Ext. {s.ext}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Real photo: behind the pharmacy counter */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-14">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <StatusBadge tone="offline">In-house pharmacy</StatusBadge>
            <h2 className="font-display text-2xl md:text-3xl text-ink mt-4">
              Every order picked and checked by a licensed pharmacist.
            </h2>
            <p className="text-slate mt-3 text-sm leading-relaxed max-w-md">
              Orders placed through the medical store are pulled from the same
              shelves your prescriptions have always come from — checked
              against your record before they're ready for counter pickup.
            </p>
            <Link to="/pharmacy" className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-mint mt-5">
              Order from the medical store <ArrowRight size={14} />
            </Link>
          </div>
          <img
            src={pharmacyCounterImg}
            alt="A pharmacist selecting medicine from a fully stocked pharmacy shelf"
            className="rounded-card w-full h-auto object-cover"
          />
        </div>
      </section>

      {/* Health checkup packages */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-14">
        <h2 className="font-display text-2xl text-ink mb-2">Preventive health checkup packages</h2>
        <p className="text-slate text-sm mb-6 max-w-2xl">
          Fixed-price packages covering the tests doctors recommend most — book online, walk in fasting where noted.
        </p>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
          {healthPackages.map((p) => (
            <div key={p.id} className="bg-white border border-black/5 rounded-card p-5 flex flex-col">
              <p className="font-display text-base text-ink">{p.name}</p>
              <p className="font-display text-2xl text-navy mt-2">₹{p.price}</p>
              <p className="text-xs text-slate mt-1">{p.tests} tests {p.fasting ? "· fasting required" : "· no fasting needed"}</p>
              <p className="text-sm text-ink/70 mt-3 flex-1">{p.includes}</p>
              <Link to="/book" className="text-sm font-semibold text-navy hover:text-mint mt-4 flex items-center gap-1">
                Book this package <ArrowRight size={12} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Accreditation / trust band */}
      <section className="bg-navy-dark text-white">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-10 grid sm:grid-cols-3 gap-6 items-center">
          <div className="flex items-center gap-3">
            <BadgeCheck className="text-mint shrink-0" size={28} />
            <div>
              <p className="font-semibold">NABH-accredited care</p>
              <p className="text-xs text-white/50">Quality & patient-safety standards</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ShieldCheck className="text-mint shrink-0" size={28} />
            <div>
              <p className="font-semibold">Cashless insurance</p>
              <p className="text-xs text-white/50">Direct claims with major insurers</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Star className="text-mint shrink-0" size={28} />
            <div>
              <p className="font-semibold">4.7/5 patient rating</p>
              <p className="text-xs text-white/50">Based on post-visit feedback</p>
            </div>
          </div>
        </div>
      </section>

      {/* Insurance partners */}
      <section className="border-b border-black/5 bg-white">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-10">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate mb-4">Accepted insurance & TPA partners</p>
          <div className="flex flex-wrap gap-3">
            {insurancePartners.map((name) => (
              <span key={name} className="text-sm text-ink/70 border border-black/10 rounded-full px-4 py-1.5">{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Patient testimonials */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-14">
        <h2 className="font-display text-2xl text-ink mb-6">What patients say</h2>
        <div className="grid sm:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-white border border-black/5 rounded-card p-5">
              <div className="flex gap-0.5 text-amber mb-2">
                {Array.from({ length: t.rating }).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <p className="text-sm text-ink/80">"{t.note}"</p>
              <p className="text-xs text-slate mt-3 font-semibold">— {t.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-5 md:px-8 py-14">
        <h2 className="font-display text-2xl text-ink mb-6">Frequently asked questions</h2>
        <div className="flex flex-col gap-3">
          {faqs.map((f) => (
            <details key={f.q} className="bg-white border border-black/5 rounded-card p-4 group">
              <summary className="cursor-pointer font-semibold text-ink text-sm list-none flex items-center justify-between">
                {f.q}
                <span className="text-slate group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="text-sm text-ink/70 mt-2">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Booking CTA */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-16">
        <div className="bg-navy rounded-card text-white px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl">Ready when you are — online or walk-in.</h3>
            <p className="text-white/70 mt-1 text-sm max-w-md">
              Book a slot from home, or register at the front desk the moment you arrive. Both flows land on the same live schedule.
            </p>
          </div>
          <Link
            to="/book"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-mint text-navy-dark font-semibold text-sm hover:bg-mint/90 transition-colors shrink-0"
          >
            <CalendarClock size={16} /> Start booking
          </Link>
        </div>
      </section>
    </div>
  );
}

function StatCard({ icon, label, value, small }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-card p-4">
      <div className="text-mint mb-3">{icon}</div>
      <p className={`font-display ${small ? "text-base" : "text-2xl"} text-white leading-none`}>{value}</p>
      <p className="text-white/50 text-xs mt-2">{label}</p>
    </div>
  );
}
