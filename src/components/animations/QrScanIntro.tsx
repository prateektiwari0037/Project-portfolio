import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, CheckCircle2, QrCode, ShieldCheck, Sparkles } from 'lucide-react';
import type { TeamMember } from '../../types';
import { siteConfig } from '../../data/site';
import { teamMembers } from '../../data/team';
import { MemberAvatar } from '../ui/MemberAvatar';
import { TeamEmblem } from '../ui/TeamEmblem';

export interface QrScanContext {
  active: boolean;
  member: TeamMember | null;
}

export function detectQrScanEntry(): QrScanContext {
  if (typeof window === 'undefined') {
    return { active: false, member: null };
  }

  const params = new URLSearchParams(window.location.search);
  const scanParam =
    params.get('scan') === 'qr' || params.get('qr') === '1' || params.get('source') === 'qr';

  const hash = window.location.hash;
  let matchedMember: TeamMember | null = null;
  if (hash.startsWith('#member-')) {
    const memberId = hash.replace('#member-', '');
    matchedMember = teamMembers.find((m) => m.id === memberId) ?? null;
  }

  if (scanParam || matchedMember) {
    return { active: true, member: matchedMember };
  }

  return { active: false, member: null };
}

interface QrScanIntroProps {
  isOpen: boolean;
  member: TeamMember | null;
  onComplete: () => void;
}

export function QrScanIntro({ isOpen, member, onComplete }: QrScanIntroProps) {
  const reducedMotion = useReducedMotion();
  const [stage, setStage] = useState<'scanning' | 'verified'>('scanning');

  useEffect(() => {
    if (!isOpen) return;

    if (reducedMotion) {
      setStage('verified');
      const quickTimer = window.setTimeout(onComplete, 450);
      return () => window.clearTimeout(quickTimer);
    }

    setStage('scanning');
    const verifyTimer = window.setTimeout(() => {
      setStage('verified');
    }, 1250);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 2550);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onComplete();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(verifyTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, reducedMotion, onComplete]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="false"
          aria-label="QR code scan welcome animation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.35 }}
          onClick={onComplete}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050816]/90 p-4 backdrop-blur-xl"
        >
          {/* Ambient glow & grid */}
          <div
            aria-hidden="true"
            className="futuristic-grid pointer-events-none absolute inset-0 opacity-60"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-96 w-96 rounded-full opacity-35 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(99,102,241,0.55) 0%, rgba(6,182,212,0.28) 55%, transparent 75%)',
            }}
          />

          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.04, y: -12 }}
            transition={{ duration: reducedMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative w-full max-w-md overflow-hidden rounded-3xl border p-7 text-center"
            style={{
              borderColor: 'var(--border-glow)',
              backgroundColor: 'rgba(11, 17, 32, 0.92)',
            }}
          >
            {/* Top Status Pill */}
            <div className="mb-6 flex items-center justify-center">
              <span
                className="font-mono-tech inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[11px] font-semibold tracking-widest uppercase"
                style={{
                  borderColor: stage === 'verified' ? 'rgba(34,197,94,0.45)' : 'var(--border-glow)',
                  backgroundColor: 'rgba(17, 24, 39, 0.8)',
                  color: stage === 'verified' ? '#22C55E' : '#06B6D4',
                }}
              >
                {stage === 'verified' ? (
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <QrCode className="h-3.5 w-3.5 animate-pulse" aria-hidden="true" />
                )}
                <span>
                  {stage === 'verified'
                    ? 'Identity Verified • Welcome'
                    : 'QR Signal Detected • Scanning'}
                </span>
              </span>
            </div>

            {/* Scanner Frame with Reticle & Laser Sweep */}
            <div className="relative mx-auto flex h-36 w-36 items-center justify-center rounded-3xl border border-indigo-500/30 bg-[#050816]/80 p-4">
              {/* Four Corner Brackets */}
              <span className="absolute top-2 left-2 h-4 w-4 rounded-tl-md border-t-2 border-l-2 border-cyan-400" />
              <span className="absolute top-2 right-2 h-4 w-4 rounded-tr-md border-t-2 border-r-2 border-cyan-400" />
              <span className="absolute bottom-2 left-2 h-4 w-4 rounded-bl-md border-b-2 border-l-2 border-cyan-400" />
              <span className="absolute right-2 bottom-2 h-4 w-4 rounded-br-md border-r-2 border-b-2 border-cyan-400" />

              {/* Sweeping Scan Beam */}
              {!reducedMotion && (
                <motion.div
                  aria-hidden="true"
                  initial={{ top: '12%' }}
                  animate={{ top: ['12%', '84%', '12%'] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute right-3 left-3 z-20 h-[2px]"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent 0%, #06B6D4 30%, #F8FAFC 50%, #06B6D4 70%, transparent 100%)',
                    boxShadow: '0 0 12px 2px rgba(6, 182, 212, 0.7)',
                  }}
                />
              )}

              {/* Rotating Orbital Ring */}
              {!reducedMotion && (
                <motion.div
                  aria-hidden="true"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
                  className="pointer-events-none absolute inset-2 rounded-full border border-dashed border-indigo-400/35"
                />
              )}

              {/* Center Visual: Member Avatar or Team Emblem */}
              <motion.div
                initial={reducedMotion ? false : { scale: 0.85, opacity: 0.6 }}
                animate={{ scale: stage === 'verified' ? 1.05 : 1, opacity: 1 }}
                transition={{ duration: 0.45 }}
                className="relative z-10"
              >
                {member ? (
                  <MemberAvatar
                    name={member.name}
                    initials={member.initials}
                    src={member.image}
                    sizeClass="h-24 w-24"
                    textSizeClass="text-2xl"
                  />
                ) : (
                  <TeamEmblem size={84} />
                )}
              </motion.div>
            </div>

            {/* Identity Details */}
            <div className="mt-6">
              <p className="font-mono-tech text-xs tracking-widest text-cyan-400 uppercase">
                {member ? `${member.role} • ${siteConfig.teamName}` : siteConfig.eyebrow}
              </p>
              <h2 className="font-display mt-1.5 text-2xl font-bold text-white">
                {member ? member.name : siteConfig.teamName}
              </h2>
              <p className="mt-1.5 text-sm text-slate-300">
                {member
                  ? 'Opening digital business card & verified contact links...'
                  : siteConfig.primaryTagline}
              </p>
            </div>

            {/* Animated Progress Track */}
            <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: reducedMotion ? 0.3 : 2.35, ease: 'easeInOut' }}
                className="h-full"
                style={{
                  background: 'linear-gradient(90deg, #6366F1 0%, #06B6D4 55%, #8B5CF6 100%)',
                }}
              />
            </div>

            {/* Immediate Non-Blocking Skip / Enter Action */}
            <div className="mt-5 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                <ShieldCheck className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
                <span>Digital Identity Platform</span>
              </span>

              <button
                type="button"
                onClick={onComplete}
                className="btn-primary-futuristic inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Enter Now</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
