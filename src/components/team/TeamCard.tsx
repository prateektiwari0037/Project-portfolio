import { useState, type MouseEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileBadge2,
  Github,
  Globe,
  Linkedin,
  Mail,
  Maximize2,
  Phone,
  QrCode,
  Share2,
  UserPlus,
} from 'lucide-react';
import type { TeamMember } from '../../types';
import { siteConfig } from '../../data/site';
import { featuredProject } from '../../data/projects';
import { useFinePointer } from '../../hooks/useFinePointer';
import { useToast } from '../../contexts/ToastContext';
import { getMailtoHref, getTelHref, getVisibleMemberContact } from '../../utils/links';
import { copyToClipboard } from '../../utils/clipboard';
import { shareContent } from '../../utils/share';
import { downloadVCard } from '../../utils/vcard';
import { generateMemberCardPdf } from '../../utils/pdf/generators';
import { resolveMemberQrTarget } from '../../utils/qrcode';
import { MemberAvatar } from '../ui/MemberAvatar';
import { TeamEmblem } from '../ui/TeamEmblem';

interface TeamCardProps {
  member: TeamMember;
  index: number;
  onOpenProfile: (member: TeamMember) => void;
  onOpenQr: (member: TeamMember) => void;
}

export function TeamCard({ member, index, onOpenProfile, onOpenQr }: TeamCardProps) {
  const reducedMotion = useReducedMotion();
  const finePointer = useFinePointer();
  const { notify } = useToast();

  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, spotX: 50, spotY: 50, active: false });

  const contact = getVisibleMemberContact(member, siteConfig.contactVisibility);
  const mailtoHref = getMailtoHref(contact.email);
  const telHref = getTelHref(contact.phone);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (!finePointer || reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const xPct = (event.clientX - rect.left) / rect.width;
    const yPct = (event.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - yPct) * 5,
      rotateY: (xPct - 0.5) * 6,
      spotX: xPct * 100,
      spotY: yPct * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, spotX: 50, spotY: 50, active: false });
  };

  const handleCopy = async (value: string, field: 'email' | 'phone', label: string) => {
    const result = await copyToClipboard(value);
    if (result.ok) {
      setCopiedField(field);
      notify(`${member.name}'s ${label} copied to clipboard.`, 'success');
      window.setTimeout(() => setCopiedField(null), 1800);
    } else {
      notify(result.error ?? `Failed to copy ${label}.`, 'error');
    }
  };

  const handleSaveVCard = () => {
    downloadVCard(member, siteConfig.contactVisibility);
    notify(`Saved ${member.name}'s contact card (.vcf).`, 'success');
  };

  const handleDownloadPdfCard = async () => {
    if (isDownloadingPdf) return;
    setIsDownloadingPdf(true);
    const res = await generateMemberCardPdf(member, siteConfig, featuredProject);
    setIsDownloadingPdf(false);
    if (res.ok) {
      notify(`Downloaded ${res.filename}`, 'success');
    } else {
      notify(res.error ?? 'Failed to generate digital business card.', 'error');
    }
  };

  const handleShareProfile = async () => {
    const resolved = resolveMemberQrTarget(member, siteConfig.siteUrl);
    const shareUrl =
      resolved.configured && resolved.url
        ? resolved.url
        : typeof window !== 'undefined'
          ? `${window.location.origin}/#member-${member.id}`
          : `#member-${member.id}`;

    const res = await shareContent({
      title: `${member.name} — ${siteConfig.teamName}`,
      text: `Connect with ${member.name} (${member.role}) at ${siteConfig.teamName}.`,
      url: shareUrl,
    });

    if (res.ok) {
      notify(res.message, 'success');
    } else if (res.message !== 'Share cancelled.') {
      notify(res.message, 'error');
    }
  };

  return (
    <motion.article
      id={`member-${member.id}`}
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={reducedMotion ? undefined : { y: -4 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : index * 0.09 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform:
          finePointer && !reducedMotion && tilt.active
            ? `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`
            : undefined,
      }}
      className="gradient-border-card group relative flex scroll-mt-24 flex-col justify-between overflow-hidden rounded-2xl p-6"
    >
      {/* Pointer spotlight */}
      {finePointer && !reducedMotion && tilt.active && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            background: `radial-gradient(280px circle at ${tilt.spotX}% ${tilt.spotY}%, rgba(6, 182, 212, 0.12), transparent 72%)`,
          }}
        />
      )}

      {/* Top Gradient Accent Bar */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 left-0 h-1"
        style={{
          background:
            'linear-gradient(90deg, var(--accent-primary) 0%, var(--accent-secondary) 55%, var(--accent-highlight) 100%)',
        }}
      />

      <div className="relative z-10">
        {/* Card Header: Brand & Member Number */}
        <div className="mb-5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <TeamEmblem size={22} />
            <span
              className="font-mono-tech text-[11px] font-semibold tracking-wider uppercase"
              style={{ color: 'var(--accent-secondary)' }}
            >
              {siteConfig.teamName}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onOpenProfile(member)}
            aria-label={`View full profile for ${member.name}`}
            title="View Profile"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors hover:opacity-85"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-secondary)',
              color: 'var(--text-secondary)',
            }}
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View Profile</span>
          </button>
        </div>

        {/* Identity Row */}
        <div className="flex items-center gap-4">
          <MemberAvatar name={member.name} initials={member.initials} src={member.image} />
          <div className="min-w-0">
            <h3
              className="font-display truncate text-xl font-bold"
              style={{ color: 'var(--text-primary)' }}
            >
              {member.name}
            </h3>
            <p className="mt-0.5 text-sm font-semibold" style={{ color: 'var(--accent-primary)' }}>
              {member.role}
            </p>
            <p className="font-mono-tech mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
              BorderGuard AI
            </p>
          </div>
        </div>

        {/* Direct Contact Information */}
        <div
          className="mt-5 space-y-2.5 rounded-xl border p-3.5"
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-secondary)',
          }}
        >
          {contact.phone && telHref && (
            <div className="flex items-center justify-between gap-2">
              <a
                href={telHref}
                className="flex min-h-[36px] min-w-0 items-center gap-2 text-sm font-medium transition-colors hover:underline"
                style={{ color: 'var(--text-primary)' }}
              >
                <Phone
                  className="h-4 w-4 shrink-0"
                  style={{ color: 'var(--accent-secondary)' }}
                  aria-hidden="true"
                />
                <span className="truncate">{contact.phone}</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopy(contact.phone!, 'phone', 'phone number')}
                aria-label={`Copy ${member.name}'s phone number`}
                title="Copy Phone Number"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors hover:opacity-85"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-card)',
                  color: 'var(--text-secondary)',
                }}
              >
                {copiedField === 'phone' ? (
                  <Check className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          )}

          {contact.email && mailtoHref && (
            <div className="flex items-center justify-between gap-2">
              <a
                href={mailtoHref}
                className="flex min-h-[36px] min-w-0 items-center gap-2 text-sm font-medium transition-colors hover:underline"
                style={{ color: 'var(--text-primary)' }}
              >
                <Mail
                  className="h-4 w-4 shrink-0"
                  style={{ color: 'var(--accent-primary)' }}
                  aria-hidden="true"
                />
                <span className="truncate">{contact.email}</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopy(contact.email!, 'email', 'email address')}
                aria-label={`Copy ${member.name}'s email address`}
                title="Copy Email"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors hover:opacity-85"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-card)',
                  color: 'var(--text-secondary)',
                }}
              >
                {copiedField === 'email' ? (
                  <Check className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          )}

          {!contact.phone && !contact.email && (
            <p className="py-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
              Direct phone and email visibility are currently restricted by configuration.
            </p>
          )}
        </div>

        {/* Social & Portfolio Links */}
        <div className="mt-4 flex flex-wrap gap-2">
          {contact.linkedin && (
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${member.name}'s LinkedIn profile`}
              title="LinkedIn"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors hover:opacity-85"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-primary)',
              }}
            >
              <Linkedin className="h-4 w-4 text-[#0A66C2]" aria-hidden="true" />
              <span>LinkedIn</span>
              <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
            </a>
          )}

          {contact.github && (
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${member.name}'s GitHub profile`}
              title="GitHub"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors hover:opacity-85"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-primary)',
              }}
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
              <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
            </a>
          )}

          {contact.portfolio && (
            <a
              href={contact.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${member.name}'s personal portfolio`}
              title="Personal Portfolio"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors hover:opacity-85"
              style={{
                borderColor: 'var(--border-glow)',
                backgroundColor: 'var(--bg-card)',
                color: 'var(--accent-secondary)',
              }}
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
              <span>Portfolio</span>
              <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      {/* Bottom Action Bar: Save Contact, Digital Card PDF, Share, QR */}
      <div
        className="relative z-10 mt-5 grid grid-cols-2 gap-2 border-t pt-4"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <button
          type="button"
          onClick={handleSaveVCard}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors hover:opacity-90"
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-secondary)',
            color: 'var(--text-primary)',
          }}
        >
          <UserPlus
            className="h-4 w-4"
            style={{ color: 'var(--accent-secondary)' }}
            aria-hidden="true"
          />
          <span>Save Contact</span>
        </button>

        <button
          type="button"
          onClick={handleDownloadPdfCard}
          disabled={isDownloadingPdf}
          className="btn-primary-futuristic inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold disabled:opacity-60"
        >
          {isDownloadingPdf ? (
            <Download className="h-4 w-4 animate-pulse" aria-hidden="true" />
          ) : (
            <FileBadge2 className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{isDownloadingPdf ? 'Generating...' : 'Digital Card'}</span>
        </button>

        <div className="col-span-2 flex gap-2">
          {mailtoHref && (
            <a
              href={mailtoHref}
              aria-label={`Send email to ${member.name}`}
              title="Send Email"
              className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border px-2.5 text-xs font-medium transition-colors hover:opacity-85"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-primary)',
              }}
            >
              <Mail
                className="h-4 w-4"
                style={{ color: 'var(--accent-primary)' }}
                aria-hidden="true"
              />
              <span>Email</span>
            </a>
          )}

          {telHref && (
            <a
              href={telHref}
              aria-label={`Call ${member.name}`}
              title="Call Member"
              className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border px-2.5 text-xs font-medium transition-colors hover:opacity-85"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-primary)',
              }}
            >
              <Phone
                className="h-4 w-4"
                style={{ color: 'var(--accent-secondary)' }}
                aria-hidden="true"
              />
              <span>Call</span>
            </a>
          )}

          <button
            type="button"
            onClick={handleShareProfile}
            aria-label={`Share ${member.name}'s profile`}
            title="Share Profile"
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border px-3 transition-colors hover:opacity-85"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-primary)',
            }}
          >
            <Share2 className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onOpenQr(member)}
            aria-label={`Show profile QR code for ${member.name}`}
            title="Show Profile QR Code"
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border px-3 transition-colors hover:opacity-85"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-primary)',
            }}
          >
            <QrCode
              className="h-4 w-4"
              style={{ color: 'var(--accent-highlight)' }}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
