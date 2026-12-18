import { useState } from 'react';
import {
  Archive,
  Download,
  FileBadge2,
  FileSpreadsheet,
  FileText,
  Loader2,
  QrCode,
  UserPlus,
} from 'lucide-react';
import { siteConfig } from '../../data/site';
import { teamMembers } from '../../data/team';
import { featuredProject } from '../../data/projects';
import { useToast } from '../../contexts/ToastContext';
import {
  generateMemberCardPdf,
  generateProjectBriefPdf,
  generateTeamPortfolioPdf,
  type PdfProgress,
} from '../../utils/pdf/generators';
import { downloadVCard, getVCardFilename } from '../../utils/vcard';
import { downloadAllResourcesZip } from '../../utils/downloadAll';
import { downloadQrPng, resolveWebsiteQrTarget } from '../../utils/qrcode';
import { Reveal } from '../animations/Reveal';

interface DownloadCentreSectionProps {
  onOpenWebsiteQr: () => void;
}

export function DownloadCentreSection({ onOpenWebsiteQr }: DownloadCentreSectionProps) {
  const { notify } = useToast();
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [progress, setProgress] = useState<PdfProgress | null>(null);

  const websiteTarget = resolveWebsiteQrTarget(siteConfig.siteUrl);

  const runTask = async (
    key: string,
    task: (
      onProgress: (p: PdfProgress) => void,
    ) => Promise<{ ok: boolean; filename: string; error?: string }>,
  ) => {
    if (activeKey) return;
    setActiveKey(key);
    setProgress({ percent: 10, label: 'Starting download...' });
    const res = await task((p) => setProgress(p));
    setActiveKey(null);
    setProgress(null);
    if (res.ok) {
      notify(`Downloaded ${res.filename}`, 'success');
    } else {
      notify(res.error ?? 'Download failed. Please try again.', 'error');
    }
  };

  const handleWebsiteQrPng = async () => {
    if (!websiteTarget.configured || !websiteTarget.url) {
      onOpenWebsiteQr();
      return;
    }
    try {
      await downloadQrPng(websiteTarget.url, 'GLAdiators-Coders-Website-QR.png');
      notify('Downloaded GLAdiators-Coders-Website-QR.png', 'success');
    } catch {
      notify('Failed to download Website QR PNG.', 'error');
    }
  };

  return (
    <section
      id="downloads"
      className="border-b py-16 sm:py-24"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p
                className="font-mono-tech text-xs font-semibold tracking-[0.2em] uppercase"
                style={{ color: 'var(--accent-secondary)' }}
              >
                Team Profile Download &amp; Resource Hub
              </p>
              <h2
                className="font-display mt-2 text-3xl font-bold sm:text-4xl"
                style={{ color: 'var(--text-primary)' }}
              >
                Download Centre
              </h2>
              <p
                className="mt-3 text-base leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                Export the complete team portfolio, BorderGuard AI project brief, individual digital
                business cards, phone contact files or a unified ZIP bundle — generated directly in
                your browser.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  runTask('portfolio', (cb) =>
                    generateTeamPortfolioPdf(siteConfig, teamMembers, featuredProject, {
                      onProgress: cb,
                    }),
                  )
                }
                disabled={Boolean(activeKey)}
                className="btn-primary-futuristic inline-flex min-h-[46px] items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold disabled:opacity-60"
              >
                {activeKey === 'portfolio' ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Download className="h-4 w-4" aria-hidden="true" />
                )}
                <span>Download Complete Team Portfolio</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  runTask('zip-all', (cb) =>
                    downloadAllResourcesZip(siteConfig, teamMembers, featuredProject, cb),
                  )
                }
                disabled={Boolean(activeKey)}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-colors hover:opacity-85 disabled:opacity-60"
                style={{
                  borderColor: 'var(--border-glow)',
                  backgroundColor: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                }}
              >
                {activeKey === 'zip-all' ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Archive
                    className="h-4 w-4"
                    style={{ color: 'var(--accent-secondary)' }}
                    aria-hidden="true"
                  />
                )}
                <span>Download All Resources (ZIP)</span>
              </button>
            </div>
          </div>
        </Reveal>

        {/* Progress Indicator */}
        {progress && (
          <div
            role="status"
            aria-live="polite"
            className="glass-panel mt-6 rounded-2xl p-4"
            style={{ borderColor: 'var(--border-glow)' }}
          >
            <div className="flex items-center justify-between text-xs font-semibold">
              <span style={{ color: 'var(--text-primary)' }}>{progress.label}</span>
              <span className="font-mono-tech" style={{ color: 'var(--accent-secondary)' }}>
                {progress.percent}%
              </span>
            </div>
            <div
              className="mt-2 h-2 w-full overflow-hidden rounded-full"
              style={{ backgroundColor: 'var(--bg-secondary)' }}
            >
              <div
                className="h-full transition-all duration-200"
                style={{
                  width: `${progress.percent}%`,
                  background:
                    'linear-gradient(90deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)',
                }}
              />
            </div>
          </div>
        )}

        {/* Resource Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Complete Team Portfolio */}
          <article className="gradient-border-card flex flex-col justify-between rounded-2xl p-5">
            <div>
              <div className="flex items-center justify-between">
                <FileText
                  className="h-5 w-5"
                  style={{ color: 'var(--accent-primary)' }}
                  aria-hidden="true"
                />
                <span
                  className="font-mono-tech rounded-md border px-2 py-0.5 text-[11px] font-semibold"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--accent-secondary)' }}
                >
                  PDF
                </span>
              </div>
              <h3
                className="font-display mt-3 text-lg font-bold"
                style={{ color: 'var(--text-primary)' }}
              >
                Complete Team Portfolio
              </h3>
              <p className="mt-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                Multi-page A4 document covering team identity, all three digital cards, BorderGuard
                AI overview, tech stack and applications.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                runTask('portfolio', (cb) =>
                  generateTeamPortfolioPdf(siteConfig, teamMembers, featuredProject, {
                    onProgress: cb,
                  }),
                )
              }
              disabled={Boolean(activeKey)}
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors hover:opacity-85 disabled:opacity-60"
              style={{
                borderColor: 'var(--border-glow)',
                backgroundColor: 'var(--bg-secondary)',
                color: 'var(--text-primary)',
              }}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{siteConfig.downloadConfig.teamPortfolioFilename}</span>
            </button>
          </article>

          {/* BorderGuard AI Project Brief */}
          <article className="gradient-border-card flex flex-col justify-between rounded-2xl p-5">
            <div>
              <div className="flex items-center justify-between">
                <FileSpreadsheet
                  className="h-5 w-5"
                  style={{ color: 'var(--accent-secondary)' }}
                  aria-hidden="true"
                />
                <span
                  className="font-mono-tech rounded-md border px-2 py-0.5 text-[11px] font-semibold"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--accent-secondary)' }}
                >
                  PDF
                </span>
              </div>
              <h3
                className="font-display mt-3 text-lg font-bold"
                style={{ color: 'var(--text-primary)' }}
              >
                BorderGuard AI Project Brief
              </h3>
              <p className="mt-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                Concise technical brief prepared for hackathon judges, recruiters and interviewers
                with clickable demo and repository links.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                runTask('brief', (cb) =>
                  generateProjectBriefPdf(siteConfig, teamMembers, featuredProject, {
                    onProgress: cb,
                  }),
                )
              }
              disabled={Boolean(activeKey)}
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors hover:opacity-85 disabled:opacity-60"
              style={{
                borderColor: 'var(--border-glow)',
                backgroundColor: 'var(--bg-secondary)',
                color: 'var(--text-primary)',
              }}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Project Brief</span>
            </button>
          </article>

          {/* Website QR Code */}
          <article className="gradient-border-card flex flex-col justify-between rounded-2xl p-5">
            <div>
              <div className="flex items-center justify-between">
                <QrCode
                  className="h-5 w-5"
                  style={{ color: 'var(--accent-highlight)' }}
                  aria-hidden="true"
                />
                <span
                  className="font-mono-tech rounded-md border px-2 py-0.5 text-[11px] font-semibold"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--accent-secondary)' }}
                >
                  PNG
                </span>
              </div>
              <h3
                className="font-display mt-3 text-lg font-bold"
                style={{ color: 'var(--text-primary)' }}
              >
                Website QR Code
              </h3>
              <p className="mt-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                {websiteTarget.configured
                  ? `Download a scannable PNG QR code linking to ${websiteTarget.url}.`
                  : 'Configure VITE_SITE_URL to enable production website QR downloads (never points to localhost).'}
              </p>
            </div>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={handleWebsiteQrPng}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors hover:opacity-85"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-secondary)',
                  color: 'var(--text-primary)',
                }}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{websiteTarget.configured ? 'Download PNG' : 'Configure / Inspect'}</span>
              </button>
              <button
                type="button"
                onClick={onOpenWebsiteQr}
                aria-label="Open Website QR modal"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border px-3 text-xs font-semibold"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                }}
              >
                <QrCode className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* Individual Digital Card PDFs & vCards */}
          {teamMembers.map((member) => (
            <article
              key={member.id}
              className="gradient-border-card flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <FileBadge2
                    className="h-5 w-5"
                    style={{ color: 'var(--accent-primary)' }}
                    aria-hidden="true"
                  />
                  <span
                    className="font-mono-tech rounded-md border px-2 py-0.5 text-[11px] font-semibold"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--accent-secondary)',
                    }}
                  >
                    PDF + VCF
                  </span>
                </div>
                <h3
                  className="font-display mt-3 text-lg font-bold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {member.name} Digital Card
                </h3>
                <p className="mt-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  Download {member.name}&apos;s printable PDF business card with embedded QR and
                  clickable links, or save directly via vCard.
                </p>
              </div>
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={() =>
                    runTask(`card-${member.id}`, (cb) =>
                      generateMemberCardPdf(member, siteConfig, featuredProject, {
                        onProgress: cb,
                      }),
                    )
                  }
                  disabled={Boolean(activeKey)}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors hover:opacity-85 disabled:opacity-60"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-secondary)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Card PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    downloadVCard(member, siteConfig.contactVisibility);
                    notify(`Downloaded ${getVCardFilename(member)}`, 'success');
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors hover:opacity-85"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-card)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <UserPlus
                    className="h-3.5 w-3.5"
                    style={{ color: 'var(--accent-secondary)' }}
                    aria-hidden="true"
                  />
                  <span>.VCF</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
