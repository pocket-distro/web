export function LogoMark({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="2" y="2" width="28" height="28" fill="#FFFFFF" stroke="#0E1116" strokeWidth="2.2" />
      <line x1="2" y1="11" x2="30" y2="11" stroke="#0E1116" strokeWidth="2" />
      <rect x="7" y="15.5" width="18" height="9.5" fill="#1442B8" />
      <rect x="7" y="5.5" width="6" height="2" fill="#0E1116" />
      <rect x="23" y="5.5" width="2" height="2" fill="#1442B8" />
    </svg>
  );
}
