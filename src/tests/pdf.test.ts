import { describe, expect, it } from 'vitest';
import { siteConfig } from '../data/site';
import { teamMembers } from '../data/team';
import { featuredProject } from '../data/projects';
import { prepareMemberPdfData, preparePortfolioPdfData } from '../utils/pdf/preparePdfData';
import {
  generateMemberCardPdf,
  generateProjectBriefPdf,
  generateTeamPortfolioPdf,
} from '../utils/pdf/generators';

function readBlobAsLatin1(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as ArrayBuffer;
      resolve(new TextDecoder('latin1').decode(result));
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsArrayBuffer(blob);
  });
}

describe('PDF Content Preparation & Generation', () => {
  it('prepares member PDF data respecting missing fields and contact privacy', () => {
    const anandPrepared = prepareMemberPdfData(teamMembers[2], siteConfig);
    expect(anandPrepared.cardFilename).toBe('Anand-Rawat-Digital-Card.pdf');
    expect(anandPrepared.email).toBeUndefined();
    expect(anandPrepared.portfolio).toBeUndefined();
    expect(anandPrepared.qrPayload).toContain('BEGIN:VCARD');

    const hiddenPortfolio = preparePortfolioPdfData(
      { ...siteConfig, siteUrl: 'https://gladiators.example.com' },
      teamMembers,
      featuredProject,
      { showEmail: false, showPhone: false },
    );
    expect(hiddenPortfolio.websiteQrUrl).toBe('https://gladiators.example.com');
    expect(hiddenPortfolio.members[0].email).toBeUndefined();
    expect(hiddenPortfolio.members[0].phone).toBeUndefined();
  });

  it('generates valid multi-page Complete Team Portfolio PDF with selectable text and links', async () => {
    const result = await generateTeamPortfolioPdf(siteConfig, teamMembers, featuredProject, {
      download: false,
    });
    expect(result.ok).toBe(true);
    expect(result.filename).toBe('GLAdiators-Coders-Team-Portfolio.pdf');
    expect(result.pageCount).toBeGreaterThanOrEqual(4);
    expect(result.blob).toBeDefined();

    const text = await readBlobAsLatin1(result.blob!);
    expect(text.startsWith('%PDF-')).toBe(true);
    expect(text).toContain('GLAdiators Coders');
    expect(text).toContain('Prateek Tiwari');
    expect(text).toContain('Devansh Maheshwari');
    expect(text).toContain('Anand Rawat');
    expect(text).toContain('BorderGuard AI');
    expect(text).toContain('https://borderguard-ai-omega.vercel.app/');
    expect(text).toContain('https://github.com/AnandRawat11/borderGuard-AI');
    expect(text).toContain('/Subtype /Link');
    expect(text).toContain('/URI (https://github.com/AnandRawat11/borderGuard-AI)');
    expect(text).toContain('/URI (mailto:prateektiw997@gmail.com)');
  });

  it('generates valid Project Brief PDF and Individual Business Card PDFs', async () => {
    const brief = await generateProjectBriefPdf(siteConfig, teamMembers, featuredProject, {
      download: false,
    });
    expect(brief.ok).toBe(true);
    expect(brief.filename).toBe('BorderGuard-AI-Project-Brief.pdf');
    const briefText = await readBlobAsLatin1(brief.blob!);
    expect(briefText).toContain('BorderGuard AI');
    expect(briefText).toContain('human-in-the-loop');

    for (const member of teamMembers) {
      const card = await generateMemberCardPdf(member, siteConfig, featuredProject, {
        download: false,
      });
      expect(card.ok).toBe(true);
      expect(card.pageCount).toBe(1);
      const cardText = await readBlobAsLatin1(card.blob!);
      expect(cardText).toContain(member.name);
      expect(cardText).toContain(member.github!);
    }
  });
});
