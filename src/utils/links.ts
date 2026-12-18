import type { ContactVisibilityConfig, TeamMember } from '../types';

export function isSafeExternalUrl(url: string | undefined): url is string {
  if (!url) return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isValidEmail(email: string | undefined): email is string {
  if (!email) return false;
  const trimmed = email.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export function normalizeIndianPhone(phone: string | undefined): string {
  if (!phone) return '';
  const digits = phone.replace(/[^\d+]/g, '');
  if (!digits) return '';
  if (digits.startsWith('+91')) {
    const national = digits.slice(3).replace(/\D/g, '');
    return national.length === 10 ? `+91${national}` : digits;
  }
  const plainDigits = digits.replace(/\D/g, '');
  if (plainDigits.length === 10) {
    return `+91${plainDigits}`;
  }
  if (plainDigits.length === 12 && plainDigits.startsWith('91')) {
    return `+${plainDigits}`;
  }
  return digits.startsWith('+') ? digits : `+${plainDigits}`;
}

export function formatPhoneDisplay(phone: string | undefined): string {
  const normalized = normalizeIndianPhone(phone);
  if (!normalized) return '';
  if (normalized.startsWith('+91') && normalized.length === 13) {
    return `+91 ${normalized.slice(3)}`;
  }
  return normalized;
}

export function getMailtoHref(email: string | undefined): string | null {
  if (!isValidEmail(email)) return null;
  return `mailto:${email.trim()}`;
}

export function getTelHref(phone: string | undefined): string | null {
  const normalized = normalizeIndianPhone(phone);
  if (!normalized) return null;
  return `tel:${normalized}`;
}

export interface VisibleMemberContact {
  email?: string;
  phone?: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
}

export function getVisibleMemberContact(
  member: TeamMember,
  visibility: ContactVisibilityConfig,
): VisibleMemberContact {
  return {
    email: visibility.showEmail && isValidEmail(member.email) ? member.email.trim() : undefined,
    phone: visibility.showPhone && member.phone ? formatPhoneDisplay(member.phone) : undefined,
    linkedin: isSafeExternalUrl(member.linkedin) ? member.linkedin.trim() : undefined,
    github: isSafeExternalUrl(member.github) ? member.github.trim() : undefined,
    portfolio: isSafeExternalUrl(member.portfolio) ? member.portfolio.trim() : undefined,
  };
}

export function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1500);
}
