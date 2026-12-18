import type { SiteConfig } from '../types';

function parseBooleanEnv(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined || value === '') return fallback;
  const normalized = value.trim().toLowerCase();
  if (normalized === 'false' || normalized === '0' || normalized === 'no') return false;
  if (normalized === 'true' || normalized === '1' || normalized === 'yes') return true;
  return fallback;
}

export function normalizeConfiguredSiteUrl(rawUrl: string | undefined): string {
  if (!rawUrl) return '';
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase();
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return '';
    }
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '0.0.0.0' ||
      host.endsWith('.local')
    ) {
      return '';
    }
    return parsed.toString().replace(/\/+$/, '');
  } catch {
    return '';
  }
}

export const siteConfig: SiteConfig = {
  teamName: 'GLAdiators Coders',
  primaryTagline: 'Three Minds. One Vision. Limitless Innovation.',
  secondaryTagline: 'Engineering intelligent solutions for real-world challenges.',
  eyebrow: 'INNOVATION • ENGINEERING • INTELLIGENCE',
  description:
    'GLAdiators Coders is a team of developers passionate about building intelligent, scalable and impactful technology solutions by combining software engineering, artificial intelligence and modern application development.',
  footerTagline: 'Designed with Purpose. Built with Passion.',
  logo: '/images/branding/team-emblem.svg',
  siteUrl: normalizeConfiguredSiteUrl(import.meta.env.VITE_SITE_URL),
  defaultTheme: 'dark',
  seo: {
    title: 'GLAdiators Coders | Developers, Innovators & Creators of BorderGuard AI',
    description:
      'Meet GLAdiators Coders, the developers behind BorderGuard AI. Explore our team, technology, digital business cards and intelligent surveillance project.',
    ogImage: '/images/branding/og-preview.svg',
  },
  contactVisibility: {
    showEmail: parseBooleanEnv(import.meta.env.VITE_PUBLIC_SHOW_EMAIL, true),
    showPhone: parseBooleanEnv(import.meta.env.VITE_PUBLIC_SHOW_PHONE, true),
  },
  downloadConfig: {
    teamPortfolioFilename: 'GLAdiators-Coders-Team-Portfolio.pdf',
    projectBriefFilename: 'BorderGuard-AI-Project-Brief.pdf',
    zipBundleFilename: 'GLAdiators-Coders-Resource-Kit.zip',
  },
};

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'team', label: 'Team' },
  { id: 'projects', label: 'Projects' },
  { id: 'technologies', label: 'Technologies' },
  { id: 'contact', label: 'Contact' },
] as const;
