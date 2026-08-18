export default function RoomIllustration({ className = "" }) {
  return (
    <svg viewBox="0 0 240 240" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="120" cy="120" r="115" fill="#FBF0DC" />
      <rect x="40" y="70" width="160" height="110" rx="6" fill="#FFFFFF" stroke="#0F3B4D" strokeWidth="3" />
      <rect x="55" y="95" width="60" height="40" rx="4" fill="#DCF2ED" />
      <rect x="125" y="95" width="60" height="18" rx="3" fill="#1B5468" />
      <rect x="125" y="118" width="40" height="10" rx="2" fill="#E0A639" />
      <rect x="55" y="145" width="130" height="10" rx="3" fill="#4FB8A6" />
      <circle cx="70" cy="150" r="3" fill="#0F3B4D" />
      <circle cx="82" cy="150" r="3" fill="#0F3B4D" />
      <rect x="95" y="180" width="50" height="14" rx="3" fill="#0F3B4D" />
      <text x="120" y="191" textAnchor="middle" fontSize="8" fill="#FFFFFF" fontFamily="monospace">A-210</text>
    </svg>
  );
}