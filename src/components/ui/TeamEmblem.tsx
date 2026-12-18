interface TeamEmblemProps {
  className?: string;
  size?: number;
}

export function TeamEmblem({ className = '', size = 36 }: TeamEmblemProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="emblem-stroke"
          x1="10"
          y1="8"
          x2="54"
          y2="56"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="var(--accent-primary)" />
          <stop offset="50%" stopColor="var(--accent-secondary)" />
          <stop offset="100%" stopColor="var(--accent-highlight)" />
        </linearGradient>
      </defs>
      <path
        d="M32 7L54 19.5V44.5L32 57L10 44.5V19.5L32 7Z"
        stroke="url(#emblem-stroke)"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M32 13V28M16 42L28.5 34.5M48 42L35.5 34.5"
        stroke="url(#emblem-stroke)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle
        cx="32"
        cy="13"
        r="3.6"
        fill="var(--accent-primary)"
        stroke="var(--text-primary)"
        strokeWidth="1.2"
      />
      <circle
        cx="16"
        cy="42"
        r="3.6"
        fill="var(--accent-secondary)"
        stroke="var(--text-primary)"
        strokeWidth="1.2"
      />
      <circle
        cx="48"
        cy="42"
        r="3.6"
        fill="var(--accent-highlight)"
        stroke="var(--text-primary)"
        strokeWidth="1.2"
      />
      <polygon
        points="32,25 39,37 25,37"
        fill="var(--accent-secondary)"
        fillOpacity="0.9"
        stroke="var(--text-primary)"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}
