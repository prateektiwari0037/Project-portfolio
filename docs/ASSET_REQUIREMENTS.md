# Asset & Configuration Requirements

This document lists optional media assets and external configuration values that were intentionally **not fabricated** during development.

## 1. Team Profile Photographs (Provided & Configured)

Optimized `400 × 400` px WebP portraits are stored in `public/images/team/`:
- `public/images/team/prateek-tiwari.webp`
- `public/images/team/devansh-maheshwari.webp`
- `public/images/team/anand-rawat.webp`

`MemberAvatar` (`src/components/ui/MemberAvatar.tsx`) and PDF generators (`src/utils/pdf/pdfHelpers.ts`) automatically fall back to styled initials avatars (`PT`, `DM`, `AR`) if an image fails to load.

## 2. BorderGuard AI Project Screenshots (Pending)

- Location: `public/images/projects/`
- Config field: `screenshots` array in `src/data/projects.ts`
- **Current Fallback**: An abstract conceptual architecture SVG schematic is rendered in `ProjectShowcaseSection` instead of fabricated dashboard screenshots.

## 3. Optional Unprovided Developer Fields

- **Prateek Tiwari**: `portfolio` (`undefined` — not provided)
- **Anand Rawat**: `email` (`undefined` — not provided), `portfolio` (`undefined` — not provided)
- **All Members**: Optional future fields (`bio`, `skills`, `education`, `contributions`, `resume`) remain `undefined` in `src/data/team.ts`.

## 4. Production Canonical URL (`VITE_SITE_URL`)

- Required for:
  - Website QR Code PNG download & modal display
  - Member Profile URL QR codes (`<VITE_SITE_URL>/#member-<id>`)
  - `<link rel="canonical">`, `og:url`, and `dist/sitemap.xml`
- Until configured, website QR modals display a clear configuration notice, and member PDFs / QR modals offer direct vCard QR codes without pointing to `localhost`.
