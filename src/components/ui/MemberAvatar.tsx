import { useState } from 'react';

interface MemberAvatarProps {
  name: string;
  initials: string;
  src?: string;
  sizeClass?: string;
  textSizeClass?: string;
}

export function MemberAvatar({
  name,
  initials,
  src,
  sizeClass = 'h-20 w-20',
  textSizeClass = 'text-xl',
}: MemberAvatarProps) {
  const [hasError, setHasError] = useState(false);

  if (src && !hasError) {
    return (
      <div
        className={`relative shrink-0 overflow-hidden rounded-2xl border ${sizeClass}`}
        style={{ borderColor: 'var(--border-glow)' }}
      >
        <img
          src={src}
          alt={`${name} profile`}
          width={160}
          height={160}
          loading="lazy"
          decoding="async"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${name} avatar (${initials})`}
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-2xl border font-display font-bold text-white select-none ${sizeClass} ${textSizeClass}`}
      style={{
        borderColor: 'var(--border-glow)',
        background:
          'linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 60%, var(--accent-highlight) 100%)',
      }}
    >
      <span className="relative z-10 tracking-wider">{initials}</span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'radial-gradient(circle at 25% 20%, rgba(255,255,255,0.45), transparent 55%)',
        }}
      />
    </div>
  );
}
