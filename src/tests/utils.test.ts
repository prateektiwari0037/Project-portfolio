import { describe, expect, it } from 'vitest';
import { teamMembers } from '../data/team';
import { featuredProject } from '../data/projects';
import { normalizeConfiguredSiteUrl, siteConfig } from '../data/site';
import {
  formatPhoneDisplay,
  getMailtoHref,
  getTelHref,
  getVisibleMemberContact,
  isSafeExternalUrl,
  normalizeIndianPhone,
} from '../utils/links';
import { escapeVCardValue, generateVCard, getVCardFilename } from '../utils/vcard';
import {
  resolveMemberQrTarget,
  resolveProjectQrTarget,
  resolveWebsiteQrTarget,
  withQrScanParam,
} from '../utils/qrcode';
import { getInitialTheme, THEME_STORAGE_KEY } from '../utils/theme';

describe('Team & Project Data Integrity', () => {
  it('contains all three developers with exact supplied metadata', () => {
    expect(teamMembers).toHaveLength(3);
    const [prateek, devansh, anand] = teamMembers;

    expect(prateek.name).toBe('Prateek Tiwari');
    expect(prateek.email).toBe('prateektiw997@gmail.com');
    expect(prateek.portfolio).toBeUndefined();

    expect(devansh.name).toBe('Devansh Maheshwari');
    expect(devansh.email).toBe('devanshmaheshwari3011@gmail.com');
    expect(devansh.portfolio).toBe('https://devanshmaheshwari.vercel.app/');

    expect(anand.name).toBe('Anand Rawat');
    expect(anand.email).toBeUndefined();
    expect(anand.portfolio).toBeUndefined();
  });

  it('has exact BorderGuard AI repository, demo URL, features, and 15 tech rows', () => {
    expect(featuredProject.name).toBe('BorderGuard AI');
    expect(featuredProject.repositoryUrl).toBe('https://github.com/AnandRawat11/borderGuard-AI');
    expect(featuredProject.demoUrl).toBe('https://borderguard-ai-omega.vercel.app/');
    expect(featuredProject.features).toHaveLength(6);
    expect(featuredProject.technologies).toHaveLength(15);
    expect(featuredProject.architecture).toHaveLength(5);
    expect(featuredProject.applications).toHaveLength(6);
  });
});

describe('Phone Normalization, Link Validation & Contact Privacy', () => {
  it('normalizes +91 Indian phone numbers accurately', () => {
    expect(normalizeIndianPhone('+91 8302225765')).toBe('+918302225765');
    expect(normalizeIndianPhone('9690801212')).toBe('+919690801212');
    expect(formatPhoneDisplay('+917060918968')).toBe('+91 7060918968');
    expect(getTelHref('+91 7060918968')).toBe('tel:+917060918968');
  });

  it('validates external URLs and mailto links safely', () => {
    expect(isSafeExternalUrl('https://github.com/AnandRawat11')).toBe(true);
    expect(isSafeExternalUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeExternalUrl('data:text/html,<script>')).toBe(false);
    expect(getMailtoHref('prateektiw997@gmail.com')).toBe('mailto:prateektiw997@gmail.com');
    expect(getMailtoHref(undefined)).toBeNull();
  });

  it('respects public contact visibility settings', () => {
    const prateek = teamMembers[0];
    const hiddenAll = getVisibleMemberContact(prateek, { showEmail: false, showPhone: false });
    expect(hiddenAll.email).toBeUndefined();
    expect(hiddenAll.phone).toBeUndefined();
    expect(hiddenAll.github).toBe(prateek.github);
    expect(hiddenAll.linkedin).toBe(prateek.linkedin);
  });
});

describe('vCard Generation', () => {
  it('escapes special vCard characters and omits missing fields', () => {
    expect(escapeVCardValue('Hello, World; Test\\Line\nNext')).toBe(
      'Hello\\, World\\; Test\\\\Line\\nNext',
    );

    const anand = teamMembers[2];
    const vcard = generateVCard(anand, { showEmail: true, showPhone: true });
    expect(vcard).toContain('BEGIN:VCARD\r\nVERSION:3.0');
    expect(vcard).toContain('FN:Anand Rawat');
    expect(vcard).toContain('ORG:GLAdiators Coders');
    expect(vcard).toContain('TEL;TYPE=CELL,VOICE:+917060918968');
    expect(vcard).not.toContain('EMAIL;');
    expect(vcard).not.toContain('URL:http');
    expect(getVCardFilename(anand)).toBe('Anand-Rawat.vcf');
  });

  it('omits phone and email in vCard when contact visibility disables them', () => {
    const devansh = teamMembers[1];
    const vcard = generateVCard(devansh, { showEmail: false, showPhone: false });
    expect(vcard).not.toContain('TEL;');
    expect(vcard).not.toContain('EMAIL;');
    expect(vcard).toContain(`URL:${devansh.portfolio}`);
  });
});

describe('QR Code & URL Configuration', () => {
  it('rejects localhost and invalid URLs for production website QR codes', () => {
    expect(normalizeConfiguredSiteUrl('http://localhost:5173')).toBe('');
    expect(normalizeConfiguredSiteUrl('http://127.0.0.1:4173')).toBe('');
    expect(normalizeConfiguredSiteUrl('not-a-url')).toBe('');
    expect(normalizeConfiguredSiteUrl('https://gladiators.example.com/')).toBe(
      'https://gladiators.example.com',
    );

    const unconfigured = resolveWebsiteQrTarget('');
    expect(unconfigured.configured).toBe(false);
    expect(unconfigured.url).toBeNull();

    const memberQr = resolveMemberQrTarget(teamMembers[0], 'https://gladiators.example.com/');
    expect(memberQr.configured).toBe(true);
    expect(memberQr.url).toBe('https://gladiators.example.com/#member-prateek-tiwari');

    const projectQr = resolveProjectQrTarget(featuredProject);
    expect(projectQr.configured).toBe(true);
    expect(projectQr.url).toBe('https://borderguard-ai-omega.vercel.app');

    expect(withQrScanParam('https://gladiators.example.com')).toBe(
      'https://gladiators.example.com/?scan=qr',
    );
    expect(withQrScanParam('https://gladiators.example.com/#member-prateek-tiwari')).toBe(
      'https://gladiators.example.com/?scan=qr#member-prateek-tiwari',
    );
  });
});

describe('Theme Persistence', () => {
  it('defaults to dark theme and restores persisted light theme', () => {
    window.localStorage.removeItem(THEME_STORAGE_KEY);
    expect(getInitialTheme(siteConfig.defaultTheme)).toBe('dark');

    window.localStorage.setItem(THEME_STORAGE_KEY, 'light');
    expect(getInitialTheme(siteConfig.defaultTheme)).toBe('light');
    window.localStorage.removeItem(THEME_STORAGE_KEY);
  });
});
