import type { Project, SiteConfig, TeamMember } from '../../types';
import { triggerBlobDownload } from '../links';
import { generateQrDataUrl } from '../qrcode';
import {
  A4,
  PDF_COLORS,
  addPageNumbers,
  drawInitialsAvatar,
  drawPageHeader,
  drawSectionHeading,
  drawTeamEmblemVector,
  ensurePageSpace,
  tryLoadImageAsDataUrl,
} from './pdfHelpers';
import { prepareMemberPdfData, preparePortfolioPdfData } from './preparePdfData';

export interface PdfProgress {
  percent: number;
  label: string;
}

export interface PdfGenerationResult {
  ok: boolean;
  filename: string;
  pageCount?: number;
  blob?: Blob;
  error?: string;
}

export type PdfProgressCallback = (progress: PdfProgress) => void;

export async function generateMemberCardPdf(
  member: TeamMember,
  site: SiteConfig,
  project: Project,
  options?: { download?: boolean; onProgress?: PdfProgressCallback },
): Promise<PdfGenerationResult> {
  const prepared = prepareMemberPdfData(member, site);
  try {
    options?.onProgress?.({ percent: 20, label: 'Loading PDF engine...' });
    const { jsPDF } = await import('jspdf');
    options?.onProgress?.({ percent: 50, label: 'Generating profile QR code...' });

    const [qrDataUrl, photoDataUrl] = await Promise.all([
      generateQrDataUrl(prepared.qrPayload, { width: 260 }),
      tryLoadImageAsDataUrl(prepared.image),
    ]);

    options?.onProgress?.({ percent: 80, label: 'Composing digital business card...' });

    // Landscape crisp digital business card (160mm x 96mm)
    const cardW = 160;
    const cardH = 96;
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: [cardW, cardH],
    });

    // Clean light card background with deep navy header band
    doc.setFillColor(...PDF_COLORS.white);
    doc.rect(0, 0, cardW, cardH, 'F');

    doc.setFillColor(...PDF_COLORS.navy);
    doc.rect(0, 0, cardW, 24, 'F');

    // Gradient-inspired accent stripe
    doc.setFillColor(...PDF_COLORS.indigo);
    doc.rect(0, 24, cardW * 0.65, 1.4, 'F');
    doc.setFillColor(...PDF_COLORS.cyan);
    doc.rect(cardW * 0.65, 24, cardW * 0.35, 1.4, 'F');

    // Emblem + Brand in header
    drawTeamEmblemVector(doc, 13, 12, 11);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(...PDF_COLORS.white);
    doc.text(site.teamName, 22, 11);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(148, 163, 184);
    doc.text('DIGITAL BUSINESS CARD', 22, 16.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(6, 182, 212);
    doc.text(`Flagship: ${project.name}`, cardW - 10, 13.5, { align: 'right' });

    // Avatar or Photo
    const avatarX = 10;
    const avatarY = 32;
    const avatarSize = 24;
    if (photoDataUrl) {
      doc.addImage(photoDataUrl, 'PNG', avatarX, avatarY, avatarSize, avatarSize);
      doc.setDrawColor(...PDF_COLORS.indigo);
      doc.setLineWidth(0.5);
      doc.rect(avatarX, avatarY, avatarSize, avatarSize, 'S');
    } else {
      drawInitialsAvatar(doc, avatarX, avatarY, avatarSize, prepared.initials);
    }

    // Name & Role
    const infoX = 39;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(15);
    doc.setTextColor(...PDF_COLORS.navy);
    doc.text(prepared.name, infoX, 39);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...PDF_COLORS.indigo);
    doc.text(`${prepared.role}  •  ${site.teamName}`, infoX, 45);

    // Contact Details & Clickable Links
    let lineY = 54;
    const lineStep = 6.2;
    doc.setFontSize(8.5);

    if (prepared.phone) {
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...PDF_COLORS.slateMuted);
      doc.text('Phone:', infoX, lineY);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...PDF_COLORS.navy);
      doc.textWithLink(prepared.phone, infoX + 16, lineY, {
        url: `tel:${prepared.phone.replace(/\s+/g, '')}`,
      });
      lineY += lineStep;
    }

    if (prepared.email) {
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...PDF_COLORS.slateMuted);
      doc.text('Email:', infoX, lineY);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...PDF_COLORS.indigo);
      doc.textWithLink(prepared.email, infoX + 16, lineY, {
        url: `mailto:${prepared.email}`,
      });
      lineY += lineStep;
    }

    if (prepared.linkedin) {
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...PDF_COLORS.slateMuted);
      doc.text('LinkedIn:', infoX, lineY);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...PDF_COLORS.indigo);
      doc.textWithLink(prepared.linkedin.replace('https://www.', ''), infoX + 16, lineY, {
        url: prepared.linkedin,
      });
      lineY += lineStep;
    }

    if (prepared.github) {
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...PDF_COLORS.slateMuted);
      doc.text('GitHub:', infoX, lineY);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...PDF_COLORS.indigo);
      doc.textWithLink(prepared.github.replace('https://', ''), infoX + 16, lineY, {
        url: prepared.github,
      });
      lineY += lineStep;
    }

    if (prepared.portfolio) {
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...PDF_COLORS.slateMuted);
      doc.text('Portfolio:', infoX, lineY);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...PDF_COLORS.cyan);
      doc.textWithLink(prepared.portfolio.replace('https://', ''), infoX + 16, lineY, {
        url: prepared.portfolio,
      });
    }

    // QR Code Panel on Right
    const qrBoxX = 122;
    const qrBoxY = 31;
    const qrSize = 28;
    doc.setFillColor(...PDF_COLORS.surfaceLight);
    doc.setDrawColor(...PDF_COLORS.border);
    doc.setLineWidth(0.3);
    doc.roundedRect(qrBoxX - 2, qrBoxY - 2, qrSize + 4, qrSize + 10, 2, 2, 'FD');
    doc.addImage(qrDataUrl, 'PNG', qrBoxX, qrBoxY, qrSize, qrSize);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.3);
    doc.setTextColor(...PDF_COLORS.slateMuted);
    doc.text(prepared.qrLabel, qrBoxX + qrSize / 2, qrBoxY + qrSize + 4.5, { align: 'center' });

    // Footer bar
    doc.setDrawColor(...PDF_COLORS.border);
    doc.line(10, cardH - 10, cardW - 10, cardH - 10);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(...PDF_COLORS.slateMuted);
    doc.text(site.primaryTagline, 10, cardH - 5.5);
    doc.setTextColor(...PDF_COLORS.indigo);
    doc.textWithLink('Live Project Demo', cardW - 10, cardH - 5.5, {
      align: 'right',
      url: project.demoUrl,
    });

    const blob = doc.output('blob');
    if (options?.download !== false) {
      triggerBlobDownload(blob, prepared.cardFilename);
    }

    options?.onProgress?.({ percent: 100, label: 'Business card downloaded.' });
    return { ok: true, filename: prepared.cardFilename, pageCount: 1, blob };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Failed to generate business card PDF.';
    return { ok: false, filename: prepared.cardFilename, error: message };
  }
}

export async function generateTeamPortfolioPdf(
  site: SiteConfig,
  members: TeamMember[],
  project: Project,
  options?: { download?: boolean; onProgress?: PdfProgressCallback },
): Promise<PdfGenerationResult> {
  const filename = site.downloadConfig.teamPortfolioFilename;
  try {
    options?.onProgress?.({ percent: 15, label: 'Loading PDF generator...' });
    const { jsPDF } = await import('jspdf');
    const data = preparePortfolioPdfData(site, members, project);

    options?.onProgress?.({ percent: 35, label: 'Preparing team media and QR codes...' });

    const [websiteQrDataUrl, demoQrDataUrl, memberPhotos] = await Promise.all([
      data.websiteQrUrl
        ? generateQrDataUrl(data.websiteQrUrl, { width: 280 })
        : Promise.resolve(null),
      data.demoUrl ? generateQrDataUrl(data.demoUrl, { width: 240 }) : Promise.resolve(null),
      Promise.all(data.members.map((m) => tryLoadImageAsDataUrl(m.image))),
    ]);

    options?.onProgress?.({ percent: 60, label: 'Composing portfolio pages...' });

    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    // =========================================================
    // PAGE 1: Team Identity and Overview
    // =========================================================
    doc.setFillColor(...PDF_COLORS.navy);
    doc.rect(0, 0, A4.width, 62, 'F');
    doc.setFillColor(...PDF_COLORS.indigo);
    doc.rect(0, 62, A4.width * 0.68, 2, 'F');
    doc.setFillColor(...PDF_COLORS.cyan);
    doc.rect(A4.width * 0.68, 62, A4.width * 0.32, 2, 'F');

    drawTeamEmblemVector(doc, A4.marginX + 12, 26, 20);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(6, 182, 212);
    doc.text(site.eyebrow, A4.marginX + 27, 19);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(23);
    doc.setTextColor(...PDF_COLORS.white);
    doc.text(site.teamName, A4.marginX + 27, 29);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(226, 232, 240);
    doc.text(site.primaryTagline, A4.marginX + 27, 37);

    doc.setFontSize(9.5);
    doc.setTextColor(148, 163, 184);
    doc.text(site.secondaryTagline, A4.marginX + 27, 44);

    let y = 76;
    y = drawSectionHeading(doc, 'Team Introduction', y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.5);
    doc.setTextColor(...PDF_COLORS.slateDark);
    const introLines = doc.splitTextToSize(site.description, A4.contentWidth);
    doc.text(introLines, A4.marginX, y);
    y += introLines.length * 5.2 + 6;

    // 3 Factual Highlights
    const cardW = (A4.contentWidth - 8) / 3;
    const stats = [
      { value: '03', label: 'Developers' },
      { value: '01', label: 'Featured Project' },
      { value: '01', label: 'Shared Vision' },
    ];
    stats.forEach((stat, idx) => {
      const sx = A4.marginX + idx * (cardW + 4);
      doc.setFillColor(...PDF_COLORS.surfaceLight);
      doc.setDrawColor(...PDF_COLORS.border);
      doc.roundedRect(sx, y, cardW, 20, 2, 2, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(16);
      doc.setTextColor(...PDF_COLORS.indigo);
      doc.text(stat.value, sx + 6, y + 10);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(...PDF_COLORS.slateMuted);
      doc.text(stat.label, sx + 6, y + 16);
    });
    y += 30;

    y = drawSectionHeading(doc, `Flagship Project: ${project.name}`, y);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...PDF_COLORS.indigo);
    doc.text(project.subtitle, A4.marginX, y);
    y += 6;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(...PDF_COLORS.slateDark);
    const projLines = doc.splitTextToSize(project.description, A4.contentWidth);
    doc.text(projLines, A4.marginX, y);
    y += projLines.length * 5 + 8;

    // QR Code box on Page 1
    doc.setFillColor(...PDF_COLORS.surfaceLight);
    doc.setDrawColor(...PDF_COLORS.border);
    doc.roundedRect(A4.marginX, y, A4.contentWidth, 44, 2.5, 2.5, 'FD');
    if (websiteQrDataUrl && data.websiteQrUrl) {
      doc.addImage(websiteQrDataUrl, 'PNG', A4.marginX + 6, y + 5, 34, 34);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(...PDF_COLORS.navy);
      doc.text('Interactive Web Portfolio', A4.marginX + 46, y + 14);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(...PDF_COLORS.slateMuted);
      doc.text(
        'Scan the QR code or click below to visit the live GLAdiators Coders portfolio.',
        A4.marginX + 46,
        y + 21,
      );
      doc.setTextColor(...PDF_COLORS.indigo);
      doc.textWithLink(data.websiteQrUrl, A4.marginX + 46, y + 29, { url: data.websiteQrUrl });
    } else if (demoQrDataUrl && data.demoUrl) {
      doc.addImage(demoQrDataUrl, 'PNG', A4.marginX + 6, y + 5, 34, 34);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(...PDF_COLORS.navy);
      doc.text('Flagship Project Live Demo & Portfolio Status', A4.marginX + 46, y + 13);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(...PDF_COLORS.slateMuted);
      const qrNote = doc.splitTextToSize(
        'Public portfolio URL (VITE_SITE_URL) is not configured in this local build. Scan this QR code to open the BorderGuard AI live demonstration.',
        A4.contentWidth - 52,
      );
      doc.text(qrNote, A4.marginX + 46, y + 20);
      doc.setTextColor(...PDF_COLORS.indigo);
      doc.textWithLink(data.demoUrl, A4.marginX + 46, y + 34, { url: data.demoUrl });
    }

    // =========================================================
    // PAGE 2: Team Digital Cards
    // =========================================================
    doc.addPage();
    drawPageHeader(doc, 'Team Digital Cards', site.teamName);
    y = 22;
    y = drawSectionHeading(doc, 'Meet the Minds Behind the Innovation', y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(...PDF_COLORS.slateMuted);
    doc.text(
      'Three developers united by curiosity, engineering and a shared passion for building impactful technology.',
      A4.marginX,
      y,
    );
    y += 9;

    data.members.forEach((member, index) => {
      const boxHeight = 68;
      y = ensurePageSpace(doc, y, boxHeight + 6, 'Team Digital Cards', site.teamName);
      doc.setFillColor(...PDF_COLORS.white);
      doc.setDrawColor(...PDF_COLORS.border);
      doc.setLineWidth(0.35);
      doc.roundedRect(A4.marginX, y, A4.contentWidth, boxHeight, 3, 3, 'FD');

      // Left accent bar
      doc.setFillColor(...PDF_COLORS.indigo);
      doc.rect(A4.marginX, y, 2.5, boxHeight, 'F');

      const photo = memberPhotos[index];
      const avatarX = A4.marginX + 8;
      const avatarY = y + 8;
      const avatarSize = 24;
      if (photo) {
        doc.addImage(photo, 'PNG', avatarX, avatarY, avatarSize, avatarSize);
      } else {
        drawInitialsAvatar(doc, avatarX, avatarY, avatarSize, member.initials);
      }

      const contentX = A4.marginX + 38;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.setTextColor(...PDF_COLORS.navy);
      doc.text(member.name, contentX, y + 14);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(...PDF_COLORS.indigo);
      doc.text(`${member.role}  •  ${site.teamName}`, contentX, y + 20);

      let cy = y + 28;
      const cStep = 6.2;
      doc.setFontSize(9);

      if (member.phone) {
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...PDF_COLORS.slateMuted);
        doc.text('Phone:', contentX, cy);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...PDF_COLORS.navy);
        doc.textWithLink(member.phone, contentX + 20, cy, {
          url: `tel:${member.phone.replace(/\s+/g, '')}`,
        });
        cy += cStep;
      }

      if (member.email) {
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...PDF_COLORS.slateMuted);
        doc.text('Email:', contentX, cy);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...PDF_COLORS.indigo);
        doc.textWithLink(member.email, contentX + 20, cy, { url: `mailto:${member.email}` });
        cy += cStep;
      }

      if (member.linkedin) {
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...PDF_COLORS.slateMuted);
        doc.text('LinkedIn:', contentX, cy);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...PDF_COLORS.indigo);
        doc.textWithLink(member.linkedin, contentX + 20, cy, { url: member.linkedin });
        cy += cStep;
      }

      if (member.github) {
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...PDF_COLORS.slateMuted);
        doc.text('GitHub:', contentX, cy);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...PDF_COLORS.indigo);
        doc.textWithLink(member.github, contentX + 20, cy, { url: member.github });
        cy += cStep;
      }

      if (member.portfolio) {
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...PDF_COLORS.slateMuted);
        doc.text('Portfolio:', contentX, cy);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...PDF_COLORS.cyan);
        doc.textWithLink(member.portfolio, contentX + 20, cy, { url: member.portfolio });
      }

      y += boxHeight + 7;
    });

    // =========================================================
    // PAGE 3: Project Overview (BorderGuard AI)
    // =========================================================
    doc.addPage();
    drawPageHeader(doc, `${project.name} — Overview`, site.teamName);
    y = 22;

    y = drawSectionHeading(doc, `${project.name} — ${project.subtitle}`, y);
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9.5);
    doc.setTextColor(...PDF_COLORS.cyan);
    doc.text(project.tagline, A4.marginX, y);
    y += 6;

    // Clickable Project Links Bar
    doc.setFillColor(...PDF_COLORS.surfaceLight);
    doc.setDrawColor(...PDF_COLORS.border);
    doc.roundedRect(A4.marginX, y, A4.contentWidth, 14, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...PDF_COLORS.navy);
    doc.text('Live Demo:', A4.marginX + 4, y + 6);
    if (data.demoUrl) {
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...PDF_COLORS.indigo);
      doc.textWithLink(data.demoUrl, A4.marginX + 25, y + 6, { url: data.demoUrl });
    }
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...PDF_COLORS.navy);
    doc.text('Source Code:', A4.marginX + 4, y + 11.2);
    if (data.repositoryUrl) {
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...PDF_COLORS.indigo);
      doc.textWithLink(data.repositoryUrl, A4.marginX + 27, y + 11.2, {
        url: data.repositoryUrl,
      });
    }
    y += 21;

    // Problem Statement
    y = drawSectionHeading(doc, 'Problem Statement', y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(...PDF_COLORS.slateDark);
    const problemSummaryLines = doc.splitTextToSize(
      project.problemStatement.summary,
      A4.contentWidth,
    );
    doc.text(problemSummaryLines, A4.marginX, y);
    y += problemSummaryLines.length * 4.7 + 4;

    project.problemStatement.challenges.forEach((challenge) => {
      y = ensurePageSpace(doc, y, 7, `${project.name} — Overview`, site.teamName);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(...PDF_COLORS.navy);
      doc.text(`• ${challenge.title}:`, A4.marginX + 2, y);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...PDF_COLORS.slateMuted);
      const cLines = doc.splitTextToSize(challenge.description, A4.contentWidth - 46);
      doc.text(cLines, A4.marginX + 44, y);
      y += Math.max(5.5, cLines.length * 4.3 + 1.2);
    });
    y += 5;

    // Proposed Solution
    y = ensurePageSpace(doc, y, 36, `${project.name} — Overview`, site.teamName);
    y = drawSectionHeading(doc, 'Proposed Solution & Human-in-the-Loop Approach', y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(...PDF_COLORS.slateDark);
    const solLines = doc.splitTextToSize(project.solution.summary, A4.contentWidth);
    doc.text(solLines, A4.marginX, y);
    y += solLines.length * 4.6 + 3;

    doc.setFillColor(238, 242, 255);
    doc.setDrawColor(...PDF_COLORS.indigo);
    const hitlLines = doc.splitTextToSize(project.solution.humanInTheLoopNote, A4.contentWidth - 8);
    const hitlHeight = hitlLines.length * 4.5 + 6;
    y = ensurePageSpace(doc, y, hitlHeight + 4, `${project.name} — Overview`, site.teamName);
    doc.roundedRect(A4.marginX, y, A4.contentWidth, hitlHeight, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(...PDF_COLORS.indigo);
    doc.text(hitlLines, A4.marginX + 4, y + 5.5);
    y += hitlHeight + 6;

    // Main Project Capabilities
    y = ensurePageSpace(doc, y, 24, `${project.name} — Overview`, site.teamName);
    y = drawSectionHeading(doc, 'Key Capabilities (Current & Planned Scope)', y);
    project.features.forEach((feat) => {
      const fLines = doc.splitTextToSize(feat.description, A4.contentWidth - 8);
      const needed = fLines.length * 4.3 + 8;
      y = ensurePageSpace(doc, y, needed, `${project.name} — Overview`, site.teamName);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(...PDF_COLORS.navy);
      doc.text(`${feat.number}. ${feat.title}`, A4.marginX + 2, y);
      y += 4.5;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.8);
      doc.setTextColor(...PDF_COLORS.slateMuted);
      doc.text(fLines, A4.marginX + 6, y);
      y += fLines.length * 4.2 + 3.2;
    });

    // =========================================================
    // PAGE 4+: Technology and Applications
    // =========================================================
    doc.addPage();
    drawPageHeader(doc, 'Technology & Applications', site.teamName);
    y = 22;

    y = drawSectionHeading(doc, 'Technology Architecture — Current & Planned Components', y);

    project.technologies.forEach((tech) => {
      const rowHeight = 8.5;
      y = ensurePageSpace(doc, y, rowHeight + 2, 'Technology & Applications', site.teamName);
      doc.setFillColor(...PDF_COLORS.surfaceLight);
      doc.setDrawColor(...PDF_COLORS.border);
      doc.rect(A4.marginX, y - 4.5, A4.contentWidth, rowHeight, 'FD');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.3);
      doc.setTextColor(...PDF_COLORS.indigo);
      doc.text(tech.layer, A4.marginX + 3, y);

      doc.setTextColor(...PDF_COLORS.navy);
      doc.text(tech.name, A4.marginX + 42, y);

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...PDF_COLORS.slateMuted);
      doc.text(tech.purpose, A4.marginX + 106, y);
      y += rowHeight + 1;
    });
    y += 6;

    // Conceptual Architecture
    y = ensurePageSpace(doc, y, 36, 'Technology & Applications', site.teamName);
    y = drawSectionHeading(doc, 'Conceptual System Architecture Overview', y);
    const stageW = (A4.contentWidth - 8) / 5;
    project.architecture.forEach((stage, idx) => {
      const sx = A4.marginX + idx * (stageW + 2);
      doc.setFillColor(...PDF_COLORS.surfaceCard);
      doc.setDrawColor(...PDF_COLORS.indigo);
      doc.roundedRect(sx, y, stageW, 20, 2, 2, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(...PDF_COLORS.indigo);
      doc.text(`STEP ${stage.step}`, sx + 2.5, y + 5.5);
      doc.setFontSize(8);
      doc.setTextColor(...PDF_COLORS.navy);
      const tLines = doc.splitTextToSize(stage.title, stageW - 5);
      doc.text(tLines, sx + 2.5, y + 10.5);
    });
    y += 27;

    // Real-World Applications
    y = ensurePageSpace(doc, y, 42, 'Technology & Applications', site.teamName);
    y = drawSectionHeading(doc, 'Potential Real-World Application Areas', y);
    project.applications.forEach((app) => {
      y = ensurePageSpace(doc, y, 8, 'Technology & Applications', site.teamName);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(...PDF_COLORS.navy);
      doc.text(`• ${app.title}:`, A4.marginX + 2, y);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...PDF_COLORS.slateMuted);
      doc.text(app.purpose, A4.marginX + 64, y);
      y += 6;
    });
    y += 6;

    // Attribution & Contact Footer Box
    y = ensurePageSpace(doc, y, 28, 'Technology & Applications', site.teamName);
    doc.setFillColor(...PDF_COLORS.navy);
    doc.roundedRect(A4.marginX, y, A4.contentWidth, 24, 2.5, 2.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...PDF_COLORS.white);
    doc.text(`${project.attribution}  —  ${site.footerTagline}`, A4.marginX + 6, y + 9);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(148, 163, 184);
    doc.text(
      `Developers: ${data.members.map((m) => m.name).join('  •  ')}`,
      A4.marginX + 6,
      y + 16.5,
    );

    addPageNumbers(doc, site.teamName);

    options?.onProgress?.({ percent: 90, label: 'Finalizing PDF download...' });
    const blob = doc.output('blob');
    const pageCount = doc.getNumberOfPages();
    if (options?.download !== false) {
      triggerBlobDownload(blob, filename);
    }
    options?.onProgress?.({ percent: 100, label: 'Complete Team Portfolio downloaded.' });
    return { ok: true, filename, pageCount, blob };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to generate portfolio PDF.';
    return { ok: false, filename, error: message };
  }
}

export async function generateProjectBriefPdf(
  site: SiteConfig,
  members: TeamMember[],
  project: Project,
  options?: { download?: boolean; onProgress?: PdfProgressCallback },
): Promise<PdfGenerationResult> {
  const filename = site.downloadConfig.projectBriefFilename;
  try {
    options?.onProgress?.({ percent: 20, label: 'Loading PDF engine...' });
    const { jsPDF } = await import('jspdf');
    const data = preparePortfolioPdfData(site, members, project);

    options?.onProgress?.({ percent: 55, label: 'Building BorderGuard AI Project Brief...' });
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    // Header banner
    doc.setFillColor(...PDF_COLORS.navy);
    doc.rect(0, 0, A4.width, 40, 'F');
    doc.setFillColor(...PDF_COLORS.indigo);
    doc.rect(0, 40, A4.width * 0.65, 1.5, 'F');
    doc.setFillColor(...PDF_COLORS.cyan);
    doc.rect(A4.width * 0.65, 40, A4.width * 0.35, 1.5, 'F');

    drawTeamEmblemVector(doc, A4.marginX + 9, 20, 14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(6, 182, 212);
    doc.text(`${site.teamName.toUpperCase()}  •  PROJECT BRIEF`, A4.marginX + 20, 14);
    doc.setFontSize(20);
    doc.setTextColor(...PDF_COLORS.white);
    doc.text(project.name, A4.marginX + 20, 23);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(203, 213, 225);
    doc.text(project.tagline, A4.marginX + 20, 30.5);

    let y = 50;

    // Links Row
    if (data.demoUrl) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(...PDF_COLORS.navy);
      doc.text('Live Demo:', A4.marginX, y);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...PDF_COLORS.indigo);
      doc.textWithLink(data.demoUrl, A4.marginX + 22, y, { url: data.demoUrl });
      y += 5.5;
    }
    if (data.repositoryUrl) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(...PDF_COLORS.navy);
      doc.text('Source Code:', A4.marginX, y);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...PDF_COLORS.indigo);
      doc.textWithLink(data.repositoryUrl, A4.marginX + 24, y, { url: data.repositoryUrl });
      y += 8;
    }

    // Problem & Solution
    y = drawSectionHeading(doc, 'Problem Statement', y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.3);
    doc.setTextColor(...PDF_COLORS.slateDark);
    const probLines = doc.splitTextToSize(project.problemStatement.summary, A4.contentWidth);
    doc.text(probLines, A4.marginX, y);
    y += probLines.length * 4.5 + 6;

    y = drawSectionHeading(doc, 'Proposed Solution', y);
    const solLines = doc.splitTextToSize(project.solution.summary, A4.contentWidth);
    doc.text(solLines, A4.marginX, y);
    y += solLines.length * 4.5 + 3;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(...PDF_COLORS.indigo);
    const hitl = doc.splitTextToSize(project.solution.humanInTheLoopNote, A4.contentWidth);
    doc.text(hitl, A4.marginX, y);
    y += hitl.length * 4.3 + 6;

    // 6 Major Capabilities
    y = drawSectionHeading(doc, 'Six Major Capabilities', y);
    project.features.forEach((feat) => {
      const desc = doc.splitTextToSize(feat.description, A4.contentWidth - 6);
      y = ensurePageSpace(doc, y, desc.length * 4.2 + 8, `${project.name} Brief`, site.teamName);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.2);
      doc.setTextColor(...PDF_COLORS.navy);
      doc.text(`${feat.number}. ${feat.title}`, A4.marginX, y);
      y += 4.3;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.6);
      doc.setTextColor(...PDF_COLORS.slateMuted);
      doc.text(desc, A4.marginX + 4, y);
      y += desc.length * 4 + 2.8;
    });

    // Architecture + Tech Stack + Applications
    y = ensurePageSpace(doc, y, 25, `${project.name} Brief`, site.teamName);
    y += 2;
    y = drawSectionHeading(doc, 'Conceptual System Architecture', y);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...PDF_COLORS.indigo);
    const archChain = project.architecture.map((s) => s.title).join('  ->  ');
    const archLines = doc.splitTextToSize(archChain, A4.contentWidth);
    doc.text(archLines, A4.marginX, y);
    y += archLines.length * 4.6 + 6;

    y = ensurePageSpace(doc, y, 28, `${project.name} Brief`, site.teamName);
    y = drawSectionHeading(doc, 'Technology Stack (Current & Planned)', y);
    project.technologies.forEach((t) => {
      y = ensurePageSpace(doc, y, 6.5, `${project.name} Brief`, site.teamName);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.3);
      doc.setTextColor(...PDF_COLORS.navy);
      doc.text(`${t.layer}: ${t.name}`, A4.marginX, y);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...PDF_COLORS.slateMuted);
      doc.text(`— ${t.purpose}`, A4.marginX + 78, y);
      y += 5.2;
    });
    y += 5;

    y = ensurePageSpace(doc, y, 25, `${project.name} Brief`, site.teamName);
    y = drawSectionHeading(doc, 'Potential Applications', y);
    project.applications.forEach((app) => {
      y = ensurePageSpace(doc, y, 6, `${project.name} Brief`, site.teamName);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.6);
      doc.setTextColor(...PDF_COLORS.navy);
      doc.text(`• ${app.title}:`, A4.marginX, y);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...PDF_COLORS.slateMuted);
      doc.text(app.purpose, A4.marginX + 58, y);
      y += 5.2;
    });
    y += 6;

    // Team Members & Contact Details
    y = ensurePageSpace(doc, y, 36, `${project.name} Brief`, site.teamName);
    y = drawSectionHeading(doc, 'Development Team — GLAdiators Coders', y);
    data.members.forEach((m) => {
      y = ensurePageSpace(doc, y, 13, `${project.name} Brief`, site.teamName);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.2);
      doc.setTextColor(...PDF_COLORS.navy);
      const contactParts = [m.phone, m.email].filter(Boolean).join('  |  ');
      doc.text(`${m.name} (${m.role})${contactParts ? `  —  ${contactParts}` : ''}`, A4.marginX, y);
      y += 4.5;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.2);
      doc.setTextColor(...PDF_COLORS.indigo);
      const linkLine = [m.linkedin, m.github, m.portfolio].filter(Boolean).join('  •  ');
      doc.text(linkLine, A4.marginX + 3, y);
      y += 6.2;
    });

    addPageNumbers(doc, site.teamName);
    const blob = doc.output('blob');
    const pageCount = doc.getNumberOfPages();
    if (options?.download !== false) {
      triggerBlobDownload(blob, filename);
    }
    options?.onProgress?.({ percent: 100, label: 'Project Brief PDF downloaded.' });
    return { ok: true, filename, pageCount, blob };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Failed to generate project brief PDF.';
    return { ok: false, filename, error: message };
  }
}
