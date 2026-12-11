interface EvoGrowMarkProps {
  className?: string;
}

export function EvoGrowMark({ className = "w-8 h-8" }: EvoGrowMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="evo-mark-leaf" x1="12" y1="50" x2="52" y2="10" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#16a34a" />
          <stop offset="100%" stopColor="#4ade80" />
        </linearGradient>
        <linearGradient id="evo-mark-trace" x1="28" y1="54" x2="52" y2="16" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0f766e" />
          <stop offset="100%" stopColor="#14b8a6" />
        </linearGradient>
      </defs>
      <path
        d="M27 49V31C27 21 20 14 11 14C11 24 17 31 27 31"
        stroke="url(#evo-mark-leaf)"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17 20L24 27"
        stroke="url(#evo-mark-leaf)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M32 34C32 23 32 14 32 10C39 14 42 22 36 29"
        stroke="url(#evo-mark-leaf)"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32 52V32L44 20V14"
        stroke="url(#evo-mark-trace)"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M38 52V37L49 27"
        stroke="url(#evo-mark-leaf)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M44 52V42L51 36"
        stroke="url(#evo-mark-trace)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="44" cy="13" r="3.4" fill="#ffffff" stroke="#0f766e" strokeWidth="2.6" />
      <circle cx="50" cy="26" r="3.2" fill="#ffffff" stroke="#16a34a" strokeWidth="2.6" />
      <circle cx="52" cy="35" r="3.0" fill="#ffffff" stroke="#0f766e" strokeWidth="2.6" />
    </svg>
  );
}
