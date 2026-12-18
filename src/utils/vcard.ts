import type { ContactVisibilityConfig, TeamMember } from '../types';
import { getVisibleMemberContact, normalizeIndianPhone, triggerBlobDownload } from './links';

export function escapeVCardValue(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r\n|\r|\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

function splitNameParts(fullName: string): { firstName: string; lastName: string } {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length <= 1) {
    return { firstName: parts[0] ?? '', lastName: '' };
  }
  return {
    firstName: parts.slice(0, -1).join(' '),
    lastName: parts[parts.length - 1] ?? '',
  };
}

export function getVCardFilename(member: TeamMember): string {
  return `${member.name.trim().replace(/\s+/g, '-')}.vcf`;
}

export function generateVCard(
  member: TeamMember,
  visibility: ContactVisibilityConfig,
  organization = 'GLAdiators Coders',
): string {
  const contact = getVisibleMemberContact(member, visibility);
  const { firstName, lastName } = splitNameParts(member.name);

  const lines: string[] = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${escapeVCardValue(member.name)}`,
    `N:${escapeVCardValue(lastName)};${escapeVCardValue(firstName)};;;`,
    `ORG:${escapeVCardValue(organization)}`,
    `TITLE:${escapeVCardValue(member.role)}`,
  ];

  if (contact.phone) {
    const normalized = normalizeIndianPhone(contact.phone);
    if (normalized) {
      lines.push(`TEL;TYPE=CELL,VOICE:${normalized}`);
    }
  }

  if (contact.email) {
    lines.push(`EMAIL;TYPE=INTERNET,PREF:${escapeVCardValue(contact.email)}`);
  }

  if (contact.portfolio) {
    lines.push(`URL:${contact.portfolio}`);
  }

  if (contact.linkedin) {
    lines.push(`URL;TYPE=LinkedIn:${contact.linkedin}`);
  }

  if (contact.github) {
    lines.push(`URL;TYPE=GitHub:${contact.github}`);
  }

  lines.push(`NOTE:${escapeVCardValue(`${member.role} at ${organization} — BorderGuard AI`)}`);
  lines.push('END:VCARD');

  return `${lines.join('\r\n')}\r\n`;
}

export function downloadVCard(member: TeamMember, visibility: ContactVisibilityConfig): void {
  const content = generateVCard(member, visibility);
  const blob = new Blob([content], { type: 'text/vcard;charset=utf-8' });
  triggerBlobDownload(blob, getVCardFilename(member));
}
