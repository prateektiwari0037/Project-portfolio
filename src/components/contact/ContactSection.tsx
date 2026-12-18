import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Globe,
  Linkedin,
  Mail,
  Phone,
  QrCode,
  Share2,
  UserPlus,
} from 'lucide-react';
import { siteConfig } from '../../data/site';
import { teamMembers } from '../../data/team';
import { useToast } from '../../contexts/ToastContext';
import { copyToClipboard } from '../../utils/clipboard';
import { getMailtoHref, getTelHref, getVisibleMemberContact } from '../../utils/links';
import { generateQrDataUrl, resolveWebsiteQrTarget } from '../../utils/qrcode';
import { shareContent } from '../../utils/share';
import { downloadVCard } from '../../utils/vcard';
import { Reveal } from '../animations/Reveal';
import { MemberAvatar } from '../ui/MemberAvatar';

interface ContactSectionProps {
  onShareWebsite: () => void;
  onOpenWebsiteQr: () => void;
}

export function ContactSection({ onShareWebsite, onOpenWebsiteQr }: ContactSectionProps) {
  const { notify } = useToast();
  const [websiteQrUrl, setWebsiteQrUrl] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const websiteTarget = resolveWebsiteQrTarget(siteConfig.siteUrl);

  useEffect(() => {
    let active = true;
    if (!websiteTarget.configured || !websiteTarget.url) {
      setWebsiteQrUrl(null);
      return;
    }
    generateQrDataUrl(websiteTarget.url, { width: 220 })
      .then((url) => {
        if (active) setWebsiteQrUrl(url);
      })
      .catch(() => {
        if (active) setWebsiteQrUrl(null);
      });
    return () => {
      active = false;
    };
  }, [websiteTarget.configured, websiteTarget.url]);

  const handleCopy = async (id: string, value: string, label: string) => {
    const res = await copyToClipboard(value);
    if (res.ok) {
      setCopiedId(id);
      notify(`${label} copied to clipboard.`, 'success');
      window.setTimeout(() => setCopiedId(null), 1800);
    } else {
      notify(res.error ?? `Failed to copy ${label}.`, 'error');
    }
  };

  const handleShareTeam = async () => {
    const url =
      websiteTarget.configured && websiteTarget.url
        ? websiteTarget.url
        : typeof window !== 'undefined'
          ? window.location.href
          : '';
    const res = await shareContent({
      title: `${siteConfig.teamName} — Digital Portfolio`,
      text: `${siteConfig.primaryTagline} Meet the developers behind BorderGuard AI.`,
      url,
    });
    if (res.ok) {
      notify(res.message, 'success');
    } else if (res.message !== 'Share cancelled.') {
      notify(res.message, 'error');
    }
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p
              className="font-mono-tech text-xs font-semibold tracking-[0.2em] uppercase"
              style={{ color: 'var(--accent-secondary)' }}
            >
              Direct Developer Communication
            </p>
            <h2
              className="font-display mt-2 text-3xl font-bold sm:text-4xl"
              style={{ color: 'var(--text-primary)' }}
            >
              Let&apos;s Build Something Meaningful.
            </h2>
            <p
              className="mt-3 text-base leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              Interested in our work, technical collaboration or professional opportunities? Connect
              directly with the developers behind {siteConfig.teamName}.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Individual Developer Contact Channels */}
          <div className="space-y-4 lg:col-span-8">
            {teamMembers.map((member) => {
              const contact = getVisibleMemberContact(member, siteConfig.contactVisibility);
              const mailto = getMailtoHref(contact.email);
              const tel = getTelHref(contact.phone);

              return (
                <article key={member.id} className="gradient-border-card rounded-2xl p-5">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3.5">
                      <MemberAvatar
                        name={member.name}
                        initials={member.initials}
                        src={member.image}
                        sizeClass="h-14 w-14"
                        textSizeClass="text-base"
                      />
                      <div>
                        <h3
                          className="font-display text-lg font-bold"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {member.name}
                        </h3>
                        <p
                          className="text-xs font-semibold"
                          style={{ color: 'var(--accent-primary)' }}
                        >
                          {member.role} • {siteConfig.teamName}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {mailto && contact.email && (
                        <a
                          href={mailto}
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors hover:opacity-85"
                          style={{
                            borderColor: 'var(--border-subtle)',
                            backgroundColor: 'var(--bg-secondary)',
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

                      {tel && contact.phone && (
                        <a
                          href={tel}
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors hover:opacity-85"
                          style={{
                            borderColor: 'var(--border-subtle)',
                            backgroundColor: 'var(--bg-secondary)',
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

                      {contact.linkedin && (
                        <a
                          href={contact.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} LinkedIn`}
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
                          aria-label={`${member.name} GitHub`}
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
                          aria-label={`${member.name} Portfolio`}
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors hover:opacity-85"
                          style={{
                            borderColor: 'var(--border-glow)',
                            backgroundColor: 'var(--bg-card)',
                            color: 'var(--accent-secondary)',
                          }}
                        >
                          <Globe className="h-4 w-4" aria-hidden="true" />
                          <span>Portfolio</span>
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          downloadVCard(member, siteConfig.contactVisibility);
                          notify(`Saved ${member.name}'s contact (.vcf).`, 'success');
                        }}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors hover:opacity-85"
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
                        <span>vCard</span>
                      </button>
                    </div>
                  </div>

                  {/* Quick Copy Chips */}
                  {(contact.phone || contact.email) && (
                    <div
                      className="mt-4 flex flex-wrap gap-2 border-t pt-3"
                      style={{ borderColor: 'var(--border-subtle)' }}
                    >
                      {contact.phone && (
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(
                              `${member.id}-phone`,
                              contact.phone!,
                              `${member.name}'s phone`,
                            )
                          }
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono-tech text-xs"
                          style={{
                            borderColor: 'var(--border-subtle)',
                            backgroundColor: 'var(--bg-secondary)',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          {copiedId === `${member.id}-phone` ? (
                            <Check className="h-3.5 w-3.5 text-[#22C55E]" aria-hidden="true" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>{contact.phone}</span>
                        </button>
                      )}
                      {contact.email && (
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(
                              `${member.id}-email`,
                              contact.email!,
                              `${member.name}'s email`,
                            )
                          }
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono-tech text-xs"
                          style={{
                            borderColor: 'var(--border-subtle)',
                            backgroundColor: 'var(--bg-secondary)',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          {copiedId === `${member.id}-email` ? (
                            <Check className="h-3.5 w-3.5 text-[#22C55E]" aria-hidden="true" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>{contact.email}</span>
                        </button>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {/* Share & QR Column */}
          <div className="lg:col-span-4">
            <div className="gradient-border-card flex h-full flex-col justify-between rounded-2xl p-6">
              <div>
                <span
                  className="font-mono-tech text-xs font-semibold tracking-wider uppercase"
                  style={{ color: 'var(--accent-secondary)' }}
                >
                  Share &amp; QR Access
                </span>
                <h3
                  className="font-display mt-2 text-xl font-bold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Share Team Profile
                </h3>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Share the {siteConfig.teamName} portfolio link or scan the QR code to open the
                  platform on another device.
                </p>

                <div
                  className="mt-5 flex flex-col items-center rounded-2xl border p-4 text-center"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-secondary)',
                  }}
                >
                  {websiteTarget.configured && websiteQrUrl ? (
                    <>
                      <div className="rounded-xl bg-white p-2.5 shadow-sm">
                        <img
                          src={websiteQrUrl}
                          alt="GLAdiators Coders website QR code"
                          width={160}
                          height={160}
                          className="h-40 w-40"
                        />
                      </div>
                      <p
                        className="font-mono-tech mt-2.5 max-w-full truncate text-xs"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {websiteTarget.url}
                      </p>
                    </>
                  ) : (
                    <>
                      <QrCode
                        className="mb-2 h-10 w-10"
                        style={{ color: 'var(--accent-secondary)' }}
                        aria-hidden="true"
                      />
                      <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                        Public Site QR Pending Configuration
                      </p>
                      <p
                        className="mt-1 text-xs leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        Set <code className="font-mono-tech">VITE_SITE_URL</code> to enable
                        production website QR codes. Localhost URLs are intentionally excluded.
                      </p>
                    </>
                  )}
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={handleShareTeam}
                  className="btn-primary-futuristic flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
                >
                  <Share2 className="h-4 w-4" aria-hidden="true" />
                  <span>Share Team Profile</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenWebsiteQr}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors hover:opacity-85"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-secondary)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <QrCode
                    className="h-4 w-4"
                    style={{ color: 'var(--accent-highlight)' }}
                    aria-hidden="true"
                  />
                  <span>
                    {websiteTarget.configured
                      ? 'View / Download Website QR'
                      : 'QR Configuration Status'}
                  </span>
                </button>

                {websiteTarget.configured && websiteTarget.url && (
                  <button
                    type="button"
                    onClick={() => handleCopy('site-url', websiteTarget.url!, 'Website URL')}
                    className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors hover:opacity-85"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'var(--bg-card)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Public URL</span>
                  </button>
                )}

                <button type="button" onClick={onShareWebsite} className="sr-only">
                  Open Share Modal
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
