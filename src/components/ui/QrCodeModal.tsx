import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { AlertTriangle, Check, Copy, Download, Play, QrCode, Share2 } from 'lucide-react';
import type { TeamMember } from '../../types';
import { Modal } from './Modal';
import { downloadQrPng, generateQrDataUrl, withQrScanParam } from '../../utils/qrcode';
import { copyToClipboard } from '../../utils/clipboard';
import { shareContent } from '../../utils/share';
import { useToast } from '../../contexts/ToastContext';
import { useQrScan } from '../../contexts/QrScanContext';

interface QrCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  payload: string | null;
  displayUrl?: string | null;
  downloadFilename: string;
  unconfiguredReason?: string;
  fallbackVCardPayload?: string;
  fallbackLabel?: string;
  qrMember?: TeamMember | null;
  enableScanParam?: boolean;
}

export function QrCodeModal({
  isOpen,
  onClose,
  title,
  subtitle,
  payload,
  displayUrl,
  downloadFilename,
  unconfiguredReason,
  fallbackVCardPayload,
  fallbackLabel = 'Contact vCard QR',
  qrMember = null,
  enableScanParam = true,
}: QrCodeModalProps) {
  const { notify } = useToast();
  const qrScan = useQrScan();
  const reducedMotion = useReducedMotion();
  const [mode, setMode] = useState<'url' | 'vcard'>('url');
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const scanPayload = payload && enableScanParam ? withQrScanParam(payload) : payload;
  const effectivePayload = mode === 'url' ? scanPayload : (fallbackVCardPayload ?? null);

  useEffect(() => {
    setMode('url');
  }, [payload, isOpen]);

  useEffect(() => {
    let active = true;
    if (!isOpen || !effectivePayload) {
      setQrDataUrl(null);
      return;
    }
    generateQrDataUrl(effectivePayload, { width: 320 })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl(null);
      });
    return () => {
      active = false;
    };
  }, [isOpen, effectivePayload]);

  const handleCopy = async () => {
    if (!displayUrl) return;
    const res = await copyToClipboard(displayUrl);
    if (res.ok) {
      setCopied(true);
      notify('URL copied to clipboard.', 'success');
      window.setTimeout(() => setCopied(false), 2000);
    } else {
      notify(res.error ?? 'Failed to copy URL.', 'error');
    }
  };

  const handleShare = async () => {
    if (!displayUrl) return;
    const res = await shareContent({
      title,
      text: subtitle ?? title,
      url: displayUrl,
    });
    if (res.ok) {
      notify(res.message, 'success');
    } else if (res.message !== 'Share cancelled.') {
      notify(res.message, 'error');
    }
  };

  const handleDownloadPng = async () => {
    if (!effectivePayload) return;
    try {
      await downloadQrPng(effectivePayload, downloadFilename);
      notify(`Downloaded ${downloadFilename}`, 'success');
    } catch {
      notify('Failed to export QR code PNG.', 'error');
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      subtitle={subtitle}
      maxWidthClass="max-w-md"
    >
      {fallbackVCardPayload && (
        <div
          className="mb-4 flex rounded-xl border p-1"
          style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-secondary)' }}
        >
          <button
            type="button"
            onClick={() => setMode('url')}
            className="flex-1 rounded-lg px-3 py-2 text-xs font-semibold transition-colors"
            style={{
              backgroundColor: mode === 'url' ? 'var(--accent-primary)' : 'transparent',
              color: mode === 'url' ? '#FFFFFF' : 'var(--text-secondary)',
            }}
          >
            Profile URL QR
          </button>
          <button
            type="button"
            onClick={() => setMode('vcard')}
            className="flex-1 rounded-lg px-3 py-2 text-xs font-semibold transition-colors"
            style={{
              backgroundColor: mode === 'vcard' ? 'var(--accent-primary)' : 'transparent',
              color: mode === 'vcard' ? '#FFFFFF' : 'var(--text-secondary)',
            }}
          >
            {fallbackLabel}
          </button>
        </div>
      )}

      {mode === 'url' && !payload ? (
        <div
          className="rounded-2xl border p-5 text-center"
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-secondary)',
          }}
        >
          <AlertTriangle className="mx-auto mb-3 h-9 w-9 text-amber-400" aria-hidden="true" />
          <p
            className="font-display text-base font-semibold"
            style={{ color: 'var(--text-primary)' }}
          >
            Public Portfolio URL Not Configured
          </p>
          <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {unconfiguredReason ??
              'Set VITE_SITE_URL in your deployment environment so website and member QR codes point to your live public domain instead of localhost.'}
          </p>
          <div className="mt-4 flex flex-col items-center gap-2">
            {fallbackVCardPayload && (
              <button
                type="button"
                onClick={() => setMode('vcard')}
                className="btn-primary-futuristic inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold"
              >
                <QrCode className="h-4 w-4" aria-hidden="true" />
                View Direct vCard QR Instead
              </button>
            )}
            {qrScan && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  qrScan.previewQrScan(qrMember);
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors hover:opacity-85"
                style={{
                  borderColor: 'var(--border-glow)',
                  backgroundColor: 'var(--bg-card)',
                  color: 'var(--accent-secondary)',
                }}
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                Preview QR Scan Animation
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center">
          <div
            className="relative rounded-2xl border bg-white p-4 shadow-sm"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            {!reducedMotion && qrDataUrl && (
              <motion.div
                aria-hidden="true"
                initial={{ top: '10%' }}
                animate={{ top: ['10%', '86%', '10%'] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute right-3 left-3 z-10 h-[2px]"
                style={{
                  background:
                    'linear-gradient(90deg, transparent, rgba(6, 182, 212, 0.85), transparent)',
                  boxShadow: '0 0 8px rgba(6, 182, 212, 0.5)',
                }}
              />
            )}
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt={`QR code for ${title}`}
                width={256}
                height={256}
                className="h-56 w-56 sm:h-64 sm:w-64"
              />
            ) : (
              <div className="flex h-56 w-56 items-center justify-center text-sm text-slate-500">
                Generating QR...
              </div>
            )}
          </div>

          {mode === 'url' && displayUrl && (
            <p
              className="mt-3 max-w-full truncate rounded-lg border px-3 py-1.5 font-mono-tech text-xs"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-secondary)',
                color: 'var(--text-secondary)',
              }}
            >
              {displayUrl}
            </p>
          )}

          {mode === 'vcard' && (
            <p className="mt-3 text-center text-xs" style={{ color: 'var(--text-secondary)' }}>
              Scan with any phone camera to save permitted contact details directly.
            </p>
          )}

          <div className="mt-5 flex w-full flex-wrap gap-2">
            <button
              type="button"
              onClick={handleDownloadPng}
              className="btn-primary-futuristic flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download PNG
            </button>

            {mode === 'url' && displayUrl && (
              <>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors hover:opacity-85"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-secondary)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                  {copied ? 'Copied' : 'Copy'}
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Share URL"
                  className="flex min-h-[44px] items-center justify-center rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors hover:opacity-85"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-secondary)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <Share2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          {qrScan && (
            <button
              type="button"
              onClick={() => {
                onClose();
                qrScan.previewQrScan(qrMember);
              }}
              className="mt-3 inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors hover:opacity-85"
              style={{
                borderColor: 'var(--border-glow)',
                backgroundColor: 'var(--bg-secondary)',
                color: 'var(--accent-secondary)',
              }}
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Preview QR Scan Welcome Animation</span>
            </button>
          )}
        </div>
      )}
    </Modal>
  );
}
