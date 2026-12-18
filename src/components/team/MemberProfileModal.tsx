import { useEffect, useState } from 'react';
import {
  Download,
  ExternalLink,
  FileBadge2,
  Github,
  Globe,
  Linkedin,
  Mail,
  Phone,
  UserPlus,
} from 'lucide-react';
import type { TeamMember } from '../../types';
import { siteConfig } from '../../data/site';
import { featuredProject } from '../../data/projects';
import { getMailtoHref, getTelHref, getVisibleMemberContact } from '../../utils/links';
import {
  generateQrDataUrl,
  resolveMemberQrTarget,
  buildMemberVCardQrPayload,
} from '../../utils/qrcode';
import { downloadVCard } from '../../utils/vcard';
import { generateMemberCardPdf } from '../../utils/pdf/generators';
import { useToast } from '../../contexts/ToastContext';
import { Modal } from '../ui/Modal';
import { MemberAvatar } from '../ui/MemberAvatar';

interface MemberProfileModalProps {
  member: TeamMember | null;
  onClose: () => void;
}

export function MemberProfileModal({ member, onClose }: MemberProfileModalProps) {
  const { notify } = useToast();
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [qrCaption, setQrCaption] = useState('');
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);

  useEffect(() => {
    let active = true;
    if (!member) {
      setQrDataUrl(null);
      return;
    }

    const resolved = resolveMemberQrTarget(member, siteConfig.siteUrl);
    const payload =
      resolved.configured && resolved.url
        ? resolved.url
        : buildMemberVCardQrPayload(member, siteConfig.contactVisibility);

    setQrCaption(
      resolved.configured && resolved.url
        ? 'Profile URL QR Code'
        : 'Direct vCard Contact QR (Public URL unconfigured)',
    );

    generateQrDataUrl(payload, { width: 220 })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl(null);
      });

    return () => {
      active = false;
    };
  }, [member]);

  if (!member) return null;

  const contact = getVisibleMemberContact(member, siteConfig.contactVisibility);
  const mailtoHref = getMailtoHref(contact.email);
  const telHref = getTelHref(contact.phone);

  const handleDownloadPdf = async () => {
    setIsDownloadingPdf(true);
    const res = await generateMemberCardPdf(member, siteConfig, featuredProject);
    setIsDownloadingPdf(false);
    if (res.ok) {
      notify(`Downloaded ${res.filename}`, 'success');
    } else {
      notify(res.error ?? 'PDF generation failed.', 'error');
    }
  };

  return (
    <Modal
      isOpen={Boolean(member)}
      onClose={onClose}
      title={member.name}
      subtitle={`${member.role} • ${siteConfig.teamName}`}
      maxWidthClass="max-w-2xl"
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-12">
        <div className="sm:col-span-7">
          <div className="flex items-center gap-4">
            <MemberAvatar
              name={member.name}
              initials={member.initials}
              src={member.image}
              sizeClass="h-24 w-24"
              textSizeClass="text-2xl"
            />
            <div>
              <span
                className="font-mono-tech inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold"
                style={{
                  borderColor: 'var(--border-glow)',
                  color: 'var(--accent-secondary)',
                }}
              >
                {member.role}
              </span>
              <p className="mt-2 text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                Team Member — {siteConfig.teamName}
              </p>
              <p className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                Creator of {featuredProject.name}
              </p>
            </div>
          </div>

          {member.bio && (
            <p className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {member.bio}
            </p>
          )}

          <div
            className="mt-5 space-y-2.5 rounded-xl border p-4"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-secondary)',
            }}
          >
            {contact.phone && telHref && (
              <a
                href={telHref}
                className="flex min-h-[36px] items-center gap-2.5 text-sm font-medium hover:underline"
                style={{ color: 'var(--text-primary)' }}
              >
                <Phone
                  className="h-4 w-4"
                  style={{ color: 'var(--accent-secondary)' }}
                  aria-hidden="true"
                />
                <span>{contact.phone}</span>
              </a>
            )}
            {contact.email && mailtoHref && (
              <a
                href={mailtoHref}
                className="flex min-h-[36px] items-center gap-2.5 text-sm font-medium hover:underline"
                style={{ color: 'var(--text-primary)' }}
              >
                <Mail
                  className="h-4 w-4"
                  style={{ color: 'var(--accent-primary)' }}
                  aria-hidden="true"
                />
                <span>{contact.email}</span>
              </a>
            )}
            {contact.linkedin && (
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[36px] items-center gap-2.5 text-sm font-medium hover:underline"
                style={{ color: 'var(--text-primary)' }}
              >
                <Linkedin className="h-4 w-4 text-[#0A66C2]" aria-hidden="true" />
                <span className="truncate">LinkedIn Profile</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden="true" />
              </a>
            )}
            {contact.github && (
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[36px] items-center gap-2.5 text-sm font-medium hover:underline"
                style={{ color: 'var(--text-primary)' }}
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span className="truncate">GitHub Profile</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden="true" />
              </a>
            )}
            {contact.portfolio && (
              <a
                href={contact.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[36px] items-center gap-2.5 text-sm font-medium hover:underline"
                style={{ color: 'var(--accent-secondary)' }}
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
                <span className="truncate">Personal Portfolio</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* QR + Actions Column */}
        <div
          className="flex flex-col items-center justify-between rounded-2xl border p-4 sm:col-span-5"
          style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-secondary)' }}
        >
          <div className="flex flex-col items-center text-center">
            <div className="rounded-xl bg-white p-2.5 shadow-sm">
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt={`QR code for ${member.name}`}
                  width={160}
                  height={160}
                  className="h-40 w-40"
                />
              ) : (
                <div className="flex h-40 w-40 items-center justify-center text-xs text-slate-500">
                  Loading QR...
                </div>
              )}
            </div>
            <p className="mt-2.5 text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
              {qrCaption}
            </p>
          </div>

          <div className="mt-4 flex w-full flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                downloadVCard(member, siteConfig.contactVisibility);
                notify(`Saved ${member.name}'s contact card (.vcf).`, 'success');
              }}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-primary)',
              }}
            >
              <UserPlus
                className="h-4 w-4"
                style={{ color: 'var(--accent-secondary)' }}
                aria-hidden="true"
              />
              <span>Save Contact (.vcf)</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isDownloadingPdf}
              className="btn-primary-futuristic flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold disabled:opacity-60"
            >
              {isDownloadingPdf ? (
                <Download className="h-4 w-4 animate-pulse" aria-hidden="true" />
              ) : (
                <FileBadge2 className="h-4 w-4" aria-hidden="true" />
              )}
              <span>Download Business Card PDF</span>
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
