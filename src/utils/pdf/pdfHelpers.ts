import type { jsPDF } from 'jspdf';

export const PDF_COLORS = {
  navy: [15, 23, 42] as const,
  slateDark: [30, 41, 59] as const,
  slateMuted: [71, 85, 105] as const,
  slateLight: [148, 163, 184] as const,
  indigo: [79, 70, 229] as const,
  cyan: [8, 145, 178] as const,
  violet: [124, 58, 237] as const,
  surfaceLight: [248, 250, 252] as const,
  surfaceCard: [241, 245, 249] as const,
  border: [226, 232, 240] as const,
  white: [255, 255, 255] as const,
};

export const A4 = {
  width: 210,
  height: 297,
  marginX: 16,
  marginTop: 18,
  marginBottom: 18,
  contentWidth: 178,
};

export function drawTeamEmblemVector(doc: jsPDF, cx: number, cy: number, size: number) {
  const r = size / 2;
  // Hexagon outline
  const pts: Array<[number, number]> = [
    [cx, cy - r],
    [cx + r * 0.866, cy - r * 0.5],
    [cx + r * 0.866, cy + r * 0.5],
    [cx, cy + r],
    [cx - r * 0.866, cy + r * 0.5],
    [cx - r * 0.866, cy - r * 0.5],
  ];
  doc.setDrawColor(...PDF_COLORS.indigo);
  doc.setLineWidth(0.7);
  for (let i = 0; i < pts.length; i += 1) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[(i + 1) % pts.length];
    doc.line(x1, y1, x2, y2);
  }
  // Three converging traces
  doc.setDrawColor(...PDF_COLORS.cyan);
  doc.setLineWidth(0.6);
  doc.line(cx, cy - r * 0.68, cx, cy - r * 0.16);
  doc.line(cx - r * 0.56, cy + r * 0.36, cx - r * 0.16, cy + r * 0.08);
  doc.line(cx + r * 0.56, cy + r * 0.36, cx + r * 0.16, cy + r * 0.08);

  // Three mind nodes
  doc.setFillColor(...PDF_COLORS.indigo);
  doc.circle(cx, cy - r * 0.68, r * 0.11, 'F');
  doc.setFillColor(...PDF_COLORS.cyan);
  doc.circle(cx - r * 0.56, cy + r * 0.36, r * 0.11, 'F');
  doc.setFillColor(...PDF_COLORS.violet);
  doc.circle(cx + r * 0.56, cy + r * 0.36, r * 0.11, 'F');

  // Center shared vision triangle
  doc.setFillColor(...PDF_COLORS.cyan);
  doc.triangle(cx, cy - r * 0.24, cx + r * 0.22, cy + r * 0.16, cx - r * 0.22, cy + r * 0.16, 'F');
}

export async function tryLoadImageAsDataUrl(src: string | undefined): Promise<string | null> {
  if (
    !src ||
    typeof window === 'undefined' ||
    typeof Image === 'undefined' ||
    (typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent))
  ) {
    return null;
  }
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    const timeout = window.setTimeout(() => resolve(null), 1500);
    img.onload = () => {
      window.clearTimeout(timeout);
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || 200;
        canvas.height = img.naturalHeight || 200;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.drawImage(img, 0, 0);
        resolve(canvas.toDataURL('image/png'));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => {
      window.clearTimeout(timeout);
      resolve(null);
    };
    img.src = src;
  });
}

export function drawInitialsAvatar(
  doc: jsPDF,
  x: number,
  y: number,
  size: number,
  initials: string,
) {
  doc.setFillColor(...PDF_COLORS.indigo);
  doc.roundedRect(x, y, size, size, 3, 3, 'F');
  doc.setDrawColor(...PDF_COLORS.cyan);
  doc.setLineWidth(0.4);
  doc.roundedRect(x, y, size, size, 3, 3, 'S');
  doc.setTextColor(...PDF_COLORS.white);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(size * 0.42);
  doc.text(initials, x + size / 2, y + size / 2 + size * 0.14, { align: 'center' });
}

export function drawPageHeader(doc: jsPDF, sectionLabel: string, brandName: string) {
  doc.setFillColor(...PDF_COLORS.surfaceLight);
  doc.rect(0, 0, A4.width, 13, 'F');
  doc.setDrawColor(...PDF_COLORS.border);
  doc.setLineWidth(0.25);
  doc.line(0, 13, A4.width, 13);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...PDF_COLORS.indigo);
  doc.text(brandName.toUpperCase(), A4.marginX, 8.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...PDF_COLORS.slateMuted);
  doc.text(sectionLabel, A4.width - A4.marginX, 8.5, { align: 'right' });
}

export function addPageNumbers(doc: jsPDF, brandName: string) {
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i += 1) {
    doc.setPage(i);
    doc.setDrawColor(...PDF_COLORS.border);
    doc.setLineWidth(0.25);
    doc.line(A4.marginX, A4.height - 13, A4.width - A4.marginX, A4.height - 13);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...PDF_COLORS.slateMuted);
    doc.text(`${brandName}  •  BorderGuard AI Portfolio`, A4.marginX, A4.height - 8);
    doc.text(`Page ${i} of ${totalPages}`, A4.width - A4.marginX, A4.height - 8, {
      align: 'right',
    });
  }
}

export function ensurePageSpace(
  doc: jsPDF,
  currentY: number,
  neededHeight: number,
  sectionLabel: string,
  brandName: string,
): number {
  if (currentY + neededHeight <= A4.height - A4.marginBottom) {
    return currentY;
  }
  doc.addPage();
  drawPageHeader(doc, sectionLabel, brandName);
  return 20;
}

export function drawSectionHeading(doc: jsPDF, title: string, y: number): number {
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(...PDF_COLORS.navy);
  doc.text(title, A4.marginX, y);
  doc.setFillColor(...PDF_COLORS.indigo);
  doc.rect(A4.marginX, y + 2, 22, 0.9, 'F');
  doc.setFillColor(...PDF_COLORS.cyan);
  doc.rect(A4.marginX + 23, y + 2, 10, 0.9, 'F');
  return y + 7.5;
}
