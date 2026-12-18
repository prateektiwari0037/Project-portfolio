import type { ContactVisibilityConfig, Project, SiteConfig, TeamMember } from '../../types';
import { getVisibleMemberContact, isSafeExternalUrl } from '../links';
import { resolveWebsiteQrTarget } from '../qrcode';
import { generateVCard } from '../vcard';

export interface PreparedMemberPdfData {
  id: string;
  name: string;
  role: string;
  initials: string;
  image?: string;
  email?: string;
  phone?: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
  cardFilename: string;
  qrPayload: string;
  qrLabel: string;
}

export function getMemberCardPdfFilename(member: TeamMember): string {
  return `${member.name.trim().replace(/\s+/g, '-')}-Digital-Card.pdf`;
}

export function prepareMemberPdfData(member: TeamMember, site: SiteConfig): PreparedMemberPdfData {
  const contact = getVisibleMemberContact(member, site.contactVisibility);
  const websiteTarget = resolveWebsiteQrTarget(site.siteUrl);

  const qrPayload =
    websiteTarget.configured && websiteTarget.url
      ? `${websiteTarget.url}/#member-${member.id}`
      : generateVCard(member, site.contactVisibility, site.teamName);

  const qrLabel =
    websiteTarget.configured && websiteTarget.url
      ? 'Scan for Online Profile'
      : 'Scan to Save Contact (vCard)';

  return {
    id: member.id,
    name: member.name,
    role: member.role,
    initials: member.initials,
    image: member.image,
    email: contact.email,
    phone: contact.phone,
    linkedin: contact.linkedin,
    github: contact.github,
    portfolio: contact.portfolio,
    cardFilename: getMemberCardPdfFilename(member),
    qrPayload,
    qrLabel,
  };
}

export interface PreparedPortfolioPdfData {
  site: SiteConfig;
  members: PreparedMemberPdfData[];
  project: Project;
  websiteQrUrl: string | null;
  demoUrl: string | null;
  repositoryUrl: string | null;
}

export function preparePortfolioPdfData(
  site: SiteConfig,
  members: TeamMember[],
  project: Project,
  visibilityOverride?: ContactVisibilityConfig,
): PreparedPortfolioPdfData {
  const effectiveSite: SiteConfig = visibilityOverride
    ? { ...site, contactVisibility: visibilityOverride }
    : site;

  const websiteTarget = resolveWebsiteQrTarget(effectiveSite.siteUrl);

  return {
    site: effectiveSite,
    members: members.map((member) => prepareMemberPdfData(member, effectiveSite)),
    project,
    websiteQrUrl: websiteTarget.configured ? websiteTarget.url : null,
    demoUrl: isSafeExternalUrl(project.demoUrl) ? project.demoUrl : null,
    repositoryUrl: isSafeExternalUrl(project.repositoryUrl) ? project.repositoryUrl : null,
  };
}
