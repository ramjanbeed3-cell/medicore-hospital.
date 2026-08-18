export default function DoctorIllustration({ className = "" }) {
  return (
    <svg viewBox="0 0 240 240" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="120" cy="120" r="115" fill="#DCF2ED" />
      <circle cx="120" cy="98" r="34" fill="#F2C79E" />
      <path d="M92 90c0-18 12-30 28-30s28 12 28 30" fill="#16242B" />
      <path d="M162 168c0-30-19-46-42-46s-42 16-42 46c0 8 6 14 14 14h56c8 0 14-6 14-14z" fill="#FFFFFF" />
      <path d="M120 122c-13 0-24 6-31 15 6 7 16 12 31 12s25-5 31-12c-7-9-18-15-31-15z" fill="#1B5468" />
      <rect x="112" y="150" width="16" height="24" rx="3" fill="#4FB8A6" />
      <circle cx="120" cy="184" r="7" fill="#0F3B4D" />
      <path d="M104 62c4-6 10-10 16-10M136 62c-4-6-10-10-16-10" stroke="#16242B" strokeWidth="4" strokeLinecap="round" fill="none" />
    </svg>
  );
}