export default function MedicalIllustration({ className = "" }) {
  return (
    <svg viewBox="0 0 240 240" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="120" cy="120" r="115" fill="#FDE7E5" />
      <rect x="70" y="60" width="100" height="130" rx="10" fill="#FFFFFF" stroke="#0F3B4D" strokeWidth="3" />
      <rect x="105" y="85" width="30" height="70" rx="4" fill="#F2665E" />
      <rect x="85" y="110" width="70" height="20" rx="4" fill="#4FB8A6" />
      <circle cx="120" cy="175" r="6" fill="#1B5468" />
      <path d="M95 70h50" stroke="#0F3B4D" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}