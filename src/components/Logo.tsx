export function LogoMark({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="16" cy="16" r="7.2" fill="currentColor" />
      <circle cx="32" cy="16" r="5.2" fill="currentColor" />
      <circle cx="48" cy="16" r="3.5" fill="var(--color-cobalt)" />
      <circle cx="16" cy="32" r="6.8" fill="currentColor" />
      <circle cx="32" cy="32" r="6.8" fill="var(--color-cobalt)" />
      <circle cx="48" cy="32" r="5.2" fill="var(--color-cobalt)" />
      <circle cx="16" cy="48" r="4.2" fill="currentColor" />
      <circle cx="32" cy="48" r="5.8" fill="var(--color-cobalt)" />
      <circle cx="48" cy="48" r="7.5" fill="var(--color-cobalt)" />
    </svg>
  );
}
