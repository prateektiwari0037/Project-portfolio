import { useState, type MouseEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Download, Loader2, Users } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { useFinePointer } from '../../hooks/useFinePointer';
import { TeamEmblem } from '../ui/TeamEmblem';

interface HeroSectionProps {
  onDownloadPortfolio: () => void;
  isDownloadingPortfolio: boolean;
}

const VERIFIED_HIGHLIGHTS = [
  { value: '03', label: 'Developers', detail: 'Unified engineering team' },
  { value: '01', label: 'Featured Project', detail: 'BorderGuard AI platform' },
  { value: '01', label: 'Shared Vision', detail: 'Impactful intelligent systems' },
] as const;

export function HeroSection({ onDownloadPortfolio, isDownloadingPortfolio }: HeroSectionProps) {
  const reducedMotion = useReducedMotion();
  const finePointer = useFinePointer();
  const [pointer, setPointer] = useState({ x: 50, y: 30, active: false });

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (!finePointer || reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setPointer({ x, y, active: true });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPointer((prev) => ({ ...prev, active: false }))}
      className="relative overflow-hidden border-b py-16 sm:py-24 lg:py-28"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      {/* Subtle Futuristic Grid & Ambient Glows */}
      <div aria-hidden="true" className="futuristic-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-96 w-96 rounded-full opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, var(--accent-primary), transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/6 -bottom-24 h-80 w-80 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, var(--accent-secondary), transparent 70%)' }}
      />
      {finePointer && !reducedMotion && pointer.active && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(460px circle at ${pointer.x}% ${pointer.y}%, rgba(99, 102, 241, 0.14), transparent 70%)`,
          }}
        />
      )}

      {/* Floating geometric accents with orbital rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 right-[6%] hidden h-44 w-44 items-center justify-center lg:flex"
      >
        {!reducedMotion && (
          <>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-dashed border-indigo-400/25"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-5 rounded-full border border-cyan-400/20"
            />
          </>
        )}
        <div className="animate-float-slow opacity-35">
          <TeamEmblem size={116} />
        </div>
      </div>

      {/* Subtle horizontal energy pulse across hero grid */}
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ top: '0%', opacity: 0 }}
          animate={{ top: ['0%', '100%'], opacity: [0, 0.35, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute right-0 left-0 h-px"
          style={{
            background:
              'linear-gradient(90deg, transparent 5%, var(--accent-secondary) 50%, transparent 95%)',
          }}
        />
      )}

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.55 }}
          className="max-w-4xl"
        >
          <div
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5"
            style={{
              borderColor: 'var(--border-glow)',
              backgroundColor: 'var(--bg-card-glass)',
            }}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: 'var(--accent-secondary)' }}
              aria-hidden="true"
            />
            <span
              className="font-mono-tech text-[11px] font-semibold tracking-[0.2em] uppercase sm:text-xs"
              style={{ color: 'var(--accent-secondary)' }}
            >
              {siteConfig.eyebrow}
            </span>
          </div>

          <h1
            className="font-display text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl lg:text-6xl"
            style={{ color: 'var(--text-primary)' }}
          >
            Three Minds. One Vision.{' '}
            <span className="text-gradient-accent block sm:inline">Limitless Innovation.</span>
          </h1>

          <p
            className="mt-6 max-w-2xl text-base leading-relaxed sm:text-lg"
            style={{ color: 'var(--text-secondary)' }}
          >
            We are <strong style={{ color: 'var(--text-primary)' }}>{siteConfig.teamName}</strong> —
            a team of developers building intelligent technology solutions for real-world challenges
            through artificial intelligence, software engineering and collaborative innovation.
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="btn-primary-futuristic inline-flex min-h-[46px] items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold"
            >
              <span>Explore Our Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#team"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-colors hover:opacity-90"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-primary)',
              }}
            >
              <Users
                className="h-4 w-4"
                style={{ color: 'var(--accent-secondary)' }}
                aria-hidden="true"
              />
              <span>Meet Our Team</span>
            </a>

            <button
              type="button"
              onClick={onDownloadPortfolio}
              disabled={isDownloadingPortfolio}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-colors hover:opacity-90 disabled:opacity-60"
              style={{
                borderColor: 'var(--border-glow)',
                backgroundColor: 'var(--bg-card-glass)',
                color: 'var(--text-primary)',
              }}
            >
              {isDownloadingPortfolio ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Download
                  className="h-4 w-4"
                  style={{ color: 'var(--accent-primary)' }}
                  aria-hidden="true"
                />
              )}
              <span>Download Team Portfolio</span>
            </button>
          </div>
        </motion.div>

        {/* Verified Factual Highlight Cards */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:mt-16">
          {VERIFIED_HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={reducedMotion ? undefined : { y: -4 }}
              transition={{
                duration: reducedMotion ? 0 : 0.45,
                delay: reducedMotion ? 0 : 0.1 + idx * 0.08,
              }}
              className="gradient-border-card rounded-2xl p-5"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-mono-tech text-gradient-accent text-3xl font-bold sm:text-4xl">
                  {item.value}
                </span>
                <span
                  className="font-mono-tech rounded-full border px-2.5 py-0.5 text-[11px] uppercase"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  Verified
                </span>
              </div>
              <p
                className="font-display mt-3 text-base font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                {item.label}
              </p>
              <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
