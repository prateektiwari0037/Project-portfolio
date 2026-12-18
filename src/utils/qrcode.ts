import QRCode from 'qrcode';
import type { ContactVisibilityConfig, Project, TeamMember } from '../types';
import { normalizeConfiguredSiteUrl } from '../data/site';
import { triggerBlobDownload } from './links';
import { generateVCard } from './vcard';

export interface QrTargetResolution {
  configured: boolean;
  url: string | null;
  reason?: string;
}

export function resolveWebsiteQrTarget(siteUrl: string): QrTargetResolution {
  const normalized = normalizeConfiguredSiteUrl(siteUrl);
  if (!normalized) {
    return {
      configured: false,
      url: null,
      reason:
        'Public website URL is not configured yet (VITE_SITE_URL). Production QR codes do not point to localhost.',
    };
  }
  return {
    configured: true,
    url: normalized,
  };
}

export function resolveMemberQrTarget(member: TeamMember, siteUrl: string): QrTargetResolution {
  const base = resolveWebsiteQrTarget(siteUrl);
  if (!base.configured || !base.url) {
    return base;
  }
  return {
    configured: true,
    url: `${base.url}/#member-${member.id}`,
  };
}

export function resolveProjectQrTarget(project: Project): QrTargetResolution {
  const normalized = normalizeConfiguredSiteUrl(project.demoUrl);
  if (!normalized) {
    return {
      configured: false,
      url: null,
      reason: 'Live project demo URL is not configured.',
    };
  }
  return {
    configured: true,
    url: normalized,
  };
}

export function withQrScanParam(url: string): string {
  try {
    const parsed = new URL(url);
    parsed.searchParams.set('scan', 'qr');
    return parsed.toString();
  } catch {
    return url;
  }
}

export function buildMemberVCardQrPayload(
  member: TeamMember,
  visibility: ContactVisibilityConfig,
): string {
  return generateVCard(member, visibility);
}

export async function generateQrDataUrl(
  payload: string,
  options?: { width?: number; darkColor?: string; lightColor?: string },
): Promise<string> {
  return QRCode.toDataURL(payload, {
    width: options?.width ?? 320,
    margin: 2,
    errorCorrectionLevel: 'M',
    color: {
      dark: options?.darkColor ?? '#0F172A',
      light: options?.lightColor ?? '#FFFFFF',
    },
  });
}

export async function generateQrBlob(payload: string, width = 512): Promise<Blob> {
  const dataUrl = await generateQrDataUrl(payload, { width });
  const response = await fetch(dataUrl);
  return response.blob();
}

export async function downloadQrPng(payload: string, filename: string): Promise<void> {
  const blob = await generateQrBlob(payload, 512);
  triggerBlobDownload(blob, filename);
}
