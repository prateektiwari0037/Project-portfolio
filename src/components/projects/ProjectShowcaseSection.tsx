import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowDownRight,
  ExternalLink,
  FileDown,
  Github,
  Loader2,
  QrCode,
  Share2,
  Shield,
} from 'lucide-react';
import { featuredProject } from '../../data/projects';
import { siteConfig } from '../../data/site';
import { teamMembers } from '../../data/team';
import { useToast } from '../../contexts/ToastContext';
import { generateProjectBriefPdf } from '../../utils/pdf/generators';
import { resolveProjectQrTarget } from '../../utils/qrcode';
import { shareContent } from '../../utils/share';
import { Reveal } from '../animations/Reveal';
import { QrCodeModal } from '../ui/QrCodeModal';

export function ProjectShowcaseSection() {
  const { notify } = useToast();
  const reducedMotion = useReducedMotion();
  const [isDownloadingBrief, setIsDownloadingBrief] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);

  const handleDownloadBrief = async () => {
    if (isDownloadingBrief) return;
    setIsDownloadingBrief(true);
    const res = await generateProjectBriefPdf(siteConfig, teamMembers, featuredProject);
    setIsDownloadingBrief(false);
    if (res.ok) {
      notify(`Downloaded ${res.filename}`, 'success');
    } else {
      notify(res.error ?? 'Failed to generate project brief PDF.', 'error');
    }
  };

  const handleShareProject = async () => {
    const res = await shareContent({
      title: `${featuredProject.name} — ${siteConfig.teamName}`,
      text: featuredProject.tagline,
      url: featuredProject.demoUrl,
    });
    if (res.ok) {
      notify(res.message, 'success');
    } else if (res.message !== 'Share cancelled.') {
      notify(res.message, 'error');
    }
  };

  const projectQr = resolveProjectQrTarget(featuredProject);

  return (
    <section
      id="projects"
      className="border-b py-16 sm:py-24"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p
                className="font-mono-tech text-xs font-semibold tracking-[0.2em] uppercase"
                style={{ color: 'var(--accent-secondary)' }}
              >
                Flagship Project Showcase
              </p>
              <h2
                className="font-display mt-2 text-3xl font-bold sm:text-4xl"
                style={{ color: 'var(--text-primary)' }}
              >
                {featuredProject.name}
              </h2>
              <p className="mt-1.5 text-sm font-medium" style={{ color: 'var(--accent-primary)' }}>
                {featuredProject.category}
              </p>
            </div>
            <span
              className="font-mono-tech inline-flex w-fit items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs"
              style={{
                borderColor: 'var(--border-glow)',
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-secondary)',
              }}
            >
              <Shield
                className="h-3.5 w-3.5"
                style={{ color: 'var(--accent-secondary)' }}
                aria-hidden="true"
              />
              {featuredProject.attribution}
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="gradient-border-card mt-8 overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              {/* Left Column: Summary & Actions */}
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3">
                  {/* Original Geometric Project Emblem */}
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border"
                    style={{
                      borderColor: 'var(--border-glow)',
                      backgroundColor: 'var(--bg-secondary)',
                    }}
                  >
                    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                      <path
                        d="M16 3L27 8V16C27 22.5 22.2 27.6 16 29C9.8 27.6 5 22.5 5 16V8L16 3Z"
                        stroke="var(--accent-secondary)"
                        strokeWidth="2"
                      />
                      <circle
                        cx="16"
                        cy="15"
                        r="4"
                        stroke="var(--accent-primary)"
                        strokeWidth="2"
                      />
                      <circle cx="16" cy="15" r="1.5" fill="var(--accent-secondary)" />
                    </svg>
                  </div>
                  <div>
                    <h3
                      className="font-display text-xl font-bold sm:text-2xl"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {featuredProject.subtitle}
                    </h3>
                    <p className="text-sm font-medium" style={{ color: 'var(--accent-secondary)' }}>
                      {featuredProject.tagline}
                    </p>
                  </div>
                </div>

                <p
                  className="mt-5 text-base leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {featuredProject.description}
                </p>

                {/* Highlight Tech Badges */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    'React & TypeScript',
                    'Python & FastAPI',
                    'YOLOv8 + ONNX',
                    'OpenCV & FFmpeg',
                    'R3D-18',
                    'WebSockets',
                    'Groq LLM',
                    'Supabase PostgreSQL',
                  ].map((badge) => (
                    <span
                      key={badge}
                      className="font-mono-tech rounded-lg border px-2.5 py-1 text-xs font-medium"
                      style={{
                        borderColor: 'var(--border-subtle)',
                        backgroundColor: 'var(--bg-secondary)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                {/* Primary & Secondary Actions */}
                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={featuredProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary-futuristic inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
                  >
                    <span>Launch Live Demo</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href={featuredProject.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors hover:opacity-85"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'var(--bg-secondary)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>View Source Code</span>
                  </a>

                  <a
                    href="#project-features"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors hover:opacity-85"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'var(--bg-card)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <span>Explore Project</span>
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleDownloadBrief}
                    disabled={isDownloadingBrief}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors hover:opacity-85 disabled:opacity-60"
                    style={{
                      borderColor: 'var(--border-glow)',
                      backgroundColor: 'var(--bg-secondary)',
                      color: 'var(--accent-secondary)',
                    }}
                  >
                    {isDownloadingBrief ? (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <FileDown className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>Download Project Brief</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleShareProject}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors hover:opacity-85"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'var(--bg-card)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Share2 className="h-4 w-4" aria-hidden="true" />
                    <span>Share Project</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setQrOpen(true)}
                    aria-label="Show BorderGuard AI live demo QR code"
                    title="Project Demo QR Code"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border px-3 transition-colors hover:opacity-85"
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

              {/* Right Column: Clearly Identifiable Abstract Conceptual Schematic */}
              <div className="lg:col-span-5">
                <div
                  className="rounded-2xl border p-5"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-secondary)',
                  }}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span
                      className="font-mono-tech text-[11px] font-semibold tracking-wider uppercase"
                      style={{ color: 'var(--accent-secondary)' }}
                    >
                      Conceptual Illustration
                    </span>
                    <span
                      className="font-mono-tech rounded-md border px-2 py-0.5 text-[10px]"
                      style={{
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      Human-in-the-Loop
                    </span>
                  </div>

                  <svg
                    viewBox="0 0 400 260"
                    className="w-full rounded-xl border"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'var(--bg-primary)',
                    }}
                    role="img"
                    aria-label="Abstract conceptual illustration of BorderGuard AI surveillance pipeline"
                  >
                    <defs>
                      <linearGradient
                        id="bg-flow"
                        x1="0"
                        y1="0"
                        x2="400"
                        y2="260"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop offset="0%" stopColor="#6366F1" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.1" />
                      </linearGradient>
                    </defs>
                    <rect width="400" height="260" fill="url(#bg-flow)" />
                    {/* Subtle schematic grid */}
                    <path
                      d="M0 65H400M0 130H400M0 195H400M100 0V260M200 0V260M300 0V260"
                      stroke="#94A3B8"
                      strokeOpacity="0.12"
                    />
                    {/* Camera Feed Node */}
                    <rect
                      x="26"
                      y="42"
                      width="102"
                      height="58"
                      rx="10"
                      fill="#111827"
                      stroke="#6366F1"
                      strokeWidth="1.5"
                    />
                    <text
                      x="77"
                      y="67"
                      textAnchor="middle"
                      fill="#F8FAFC"
                      fontSize="11"
                      fontWeight="600"
                    >
                      CCTV Streams
                    </text>
                    <text x="77" y="84" textAnchor="middle" fill="#94A3B8" fontSize="9">
                      FFmpeg + OpenCV
                    </text>

                    {/* AI Inference Node */}
                    <rect
                      x="149"
                      y="101"
                      width="102"
                      height="58"
                      rx="10"
                      fill="#111827"
                      stroke="#06B6D4"
                      strokeWidth="1.5"
                    />
                    <text
                      x="200"
                      y="126"
                      textAnchor="middle"
                      fill="#F8FAFC"
                      fontSize="11"
                      fontWeight="600"
                    >
                      AI Analysis
                    </text>
                    <text x="200" y="143" textAnchor="middle" fill="#06B6D4" fontSize="9">
                      YOLOv8 + R3D-18
                    </text>

                    {/* Human Review Node */}
                    <rect
                      x="272"
                      y="160"
                      width="102"
                      height="58"
                      rx="10"
                      fill="#111827"
                      stroke="#8B5CF6"
                      strokeWidth="1.5"
                    />
                    <text
                      x="323"
                      y="185"
                      textAnchor="middle"
                      fill="#F8FAFC"
                      fontSize="11"
                      fontWeight="600"
                    >
                      Operator Review
                    </text>
                    <text x="323" y="202" textAnchor="middle" fill="#94A3B8" fontSize="9">
                      Decision Support
                    </text>

                    {/* Connecting paths */}
                    <path
                      d="M128 71H170V101"
                      stroke="#06B6D4"
                      strokeWidth="1.6"
                      fill="none"
                      strokeDasharray="4 3"
                    />
                    <path
                      d="M251 130H295V160"
                      stroke="#8B5CF6"
                      strokeWidth="1.6"
                      fill="none"
                      strokeDasharray="4 3"
                    />
                    <circle cx="170" cy="71" r="3" fill="#06B6D4" />
                    <circle cx="295" cy="130" r="3" fill="#8B5CF6" />
                    {!reducedMotion && (
                      <>
                        <motion.circle
                          r="4"
                          fill="#06B6D4"
                          animate={{ cx: [128, 170, 170], cy: [71, 71, 101] }}
                          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                        />
                        <motion.circle
                          r="4"
                          fill="#8B5CF6"
                          animate={{ cx: [251, 295, 295], cy: [130, 130, 160] }}
                          transition={{
                            duration: 2.2,
                            delay: 0.7,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                        />
                      </>
                    )}
                  </svg>

                  <p
                    className="mt-3 text-xs leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Abstract conceptual diagram illustrating how existing CCTV streams pass through
                    AI analysis and structured reporting for final human operator review.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <QrCodeModal
        isOpen={qrOpen}
        onClose={() => setQrOpen(false)}
        title={`${featuredProject.name} — Live Demo QR`}
        subtitle="Scan to open the BorderGuard AI live demonstration"
        payload={projectQr.configured ? projectQr.url : null}
        displayUrl={projectQr.configured ? projectQr.url : null}
        downloadFilename="BorderGuard-AI-Demo-QR.png"
        unconfiguredReason={projectQr.reason}
        enableScanParam={false}
      />
    </section>
  );
}
