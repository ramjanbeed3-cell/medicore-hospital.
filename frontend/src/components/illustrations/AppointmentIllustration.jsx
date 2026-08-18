export default function AppointmentIllustration({ className = "" }) {
  return (
    <svg viewBox="0 0 240 240" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="120" cy="120" r="115" fill="#DCF2ED" />
      <rect x="55" y="65" width="130" height="120" rx="8" fill="#FFFFFF" stroke="#0F3B4D" strokeWidth="3" />
      <rect x="55" y="65" width="130" height="28" rx="8" fill="#0F3B4D" />
      <circle cx="80" cy="79" r="5" fill="#4FB8A6" />
      <circle cx="100" cy="79" r="5" fill="#E0A639" />
      <g fill="#DCF2ED" stroke="#1B5468" strokeWidth="1.5">
        <rect x="70" y="105" width="20" height="20" rx="3" />
        <rect x="98" y="105" width="20" height="20" rx="3" />
        <rect x="126" y="105" width="20" height="20" rx="3" />
        <rect x="154" y="105" width="20" height="20" rx="3" />
        <rect x="70" y="133" width="20" height="20" rx="3" />
        <rect x="126" y="133" width="20" height="20" rx="3" fill="#4FB8A6" />
        <rect x="154" y="133" width="20" height="20" rx="3" />
      </g>
      <circle cx="136" cy="143" r="5" fill="#0F3B4D" />
    </svg>
  );
}