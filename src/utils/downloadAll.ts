import type { Project, SiteConfig, TeamMember } from '../types';
import { triggerBlobDownload } from './links';
import { generateQrBlob, resolveProjectQrTarget, resolveWebsiteQrTarget } from './qrcode';
import { generateVCard, getVCardFilename } from './vcard';
import {
  generateMemberCardPdf,
  generateProjectBriefPdf,
  generateTeamPortfolioPdf,
  type PdfProgressCallback,
} from './pdf/generators';

export async function downloadAllResourcesZip(
  site: SiteConfig,
  members: TeamMember[],
  project: Project,
  onProgress?: PdfProgressCallback,
): Promise<{ ok: boolean; filename: string; error?: string }> {
  const filename = site.downloadConfig.zipBundleFilename;
  try {
    onProgress?.({ percent: 10, label: 'Loading ZIP packager...' });
    const JSZip = (await import('jszip')).default;
    const zip = new JSZip();

    onProgress?.({ percent: 25, label: 'Generating Team Portfolio PDF...' });
    const portfolioRes = await generateTeamPortfolioPdf(site, members, project, {
      download: false,
    });
    if (portfolioRes.ok && portfolioRes.blob) {
      zip.file(portfolioRes.filename, portfolioRes.blob);
    }

    onProgress?.({ percent: 45, label: 'Generating BorderGuard AI Brief PDF...' });
    const briefRes = await generateProjectBriefPdf(site, members, project, { download: false });
    if (briefRes.ok && briefRes.blob) {
      zip.file(briefRes.filename, briefRes.blob);
    }

    onProgress?.({ percent: 65, label: 'Generating individual digital cards & vCards...' });
    for (const member of members) {
      const cardRes = await generateMemberCardPdf(member, site, project, { download: false });
      if (cardRes.ok && cardRes.blob) {
        zip.file(`cards/${cardRes.filename}`, cardRes.blob);
      }
      const vcardContent = generateVCard(member, site.contactVisibility, site.teamName);
      zip.file(`contacts/${getVCardFilename(member)}`, vcardContent);
    }

    onProgress?.({ percent: 82, label: 'Generating configured QR code PNGs...' });
    const websiteTarget = resolveWebsiteQrTarget(site.siteUrl);
    if (websiteTarget.configured && websiteTarget.url) {
      const websiteQrBlob = await generateQrBlob(websiteTarget.url);
      zip.file('qr-codes/GLAdiators-Coders-Website-QR.png', websiteQrBlob);
    }

    const demoTarget = resolveProjectQrTarget(project);
    if (demoTarget.configured && demoTarget.url) {
      const demoQrBlob = await generateQrBlob(demoTarget.url);
      zip.file('qr-codes/BorderGuard-AI-Demo-QR.png', demoQrBlob);
    }

    onProgress?.({ percent: 94, label: 'Compressing archive...' });
    const zipBlob = await zip.generateAsync({ type: 'blob' });
    triggerBlobDownload(zipBlob, filename);
    onProgress?.({ percent: 100, label: 'Resource bundle downloaded.' });
    return { ok: true, filename };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to create ZIP archive.';
    return { ok: false, filename, error: message };
  }
}
