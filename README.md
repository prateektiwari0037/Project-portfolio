# GLAdiators Coders — Team Portfolio & Digital Identity Platform

> **Three Minds. One Vision. Limitless Innovation.**
> Engineering intelligent solutions for real-world challenges.

A frontend-only, responsive team portfolio and digital identity platform built for **GLAdiators Coders** (`Prateek Tiwari`, `Devansh Maheshwari`, `Anand Rawat`) and their flagship project, **BorderGuard AI**.

---

## Features

- **Digital Identity & Interactive Business Cards**: Equal-prominence developer cards with `mailto:` / `tel:+91` communication links, external social/portfolio links, copy-to-clipboard feedback, expandable profile modal, deep-link support (`#member-<id>`), and profile QR codes.
- **Client-Side PDF Generation (Lazy-Loaded)**:
  - `GLAdiators-Coders-Team-Portfolio.pdf` — Multi-page A4 portfolio with selectable text, clickable links, page numbers, vector emblem, and QR codes.
  - `BorderGuard-AI-Project-Brief.pdf` — Judge/recruiter-ready project brief.
  - `<Member>-Digital-Card.pdf` — Individual landscape digital business cards with clickable links and embedded QR code.
- **vCard (.vcf) Contact Downloads**: Standards-compliant vCard 3.0 export with proper value escaping and privacy-aware field omission.
- **QR Code & Sharing System**: Native Web Share API with clipboard fallback, PNG QR download, vCard QR fallback, and strict localhost exclusion for production site QR codes.
- **Download Centre & ZIP Bundle**: Centralized hub with progress bar and optional one-click `GLAdiators-Coders-Resource-Kit.zip` export.
- **BorderGuard AI Flagship Showcase**: Problem statement, human-in-the-loop solution, 6-card Bento feature grid, filterable 15-layer technology architecture (`Current & Planned Components`), conceptual system architecture flow, and potential real-world application areas.
- **Theme Management & Accessibility**: Dark mode default (`#050816`) with light mode (`#F8FAFC`), `localStorage` persistence, zero-flicker initial script, WCAG 2.2 AA focus trapping, keyboard navigation, skip links, and `prefers-reduced-motion` support.

---

## Technology Stack (Portfolio Website)

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 + centralized CSS custom properties (`src/styles/tokens.css`)
- **Animations**: Motion (`motion/react`)
- **Icons**: Lucide React
- **Fonts**: Locally bundled `@fontsource/space-grotesk`, `@fontsource/inter`, `@fontsource/jetbrains-mono`
- **Client-Side Exports**: `jsPDF`, `qrcode`, `jszip`
- **Testing & Quality**: Vitest, React Testing Library, Playwright, ESLint, Prettier

---

## Installation & Local Development

### Prerequisites

- Node.js 20+ (verified with Node v24.18.0)
- npm 10+

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

### Production Build & Local Preview

```bash
npm run build
npm run preview
```

---

## Folder Structure

```text
d:\teamPortfolio/
├── public/
│   ├── images/
│   │   ├── branding/
│   │   │   ├── og-preview.svg
│   │   │   └── team-emblem.svg
│   │   ├── projects/
│   │   └── team/
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── animations/
│   │   ├── architecture/
│   │   ├── contact/
│   │   ├── downloads/
│   │   ├── hero/
│   │   ├── layout/
│   │   ├── navigation/
│   │   ├── projects/
│   │   ├── team/
│   │   ├── technology/
│   │   └── ui/
│   ├── contexts/
│   ├── data/
│   │   ├── projects.ts
│   │   ├── site.ts
│   │   └── team.ts
│   ├── hooks/
│   ├── styles/
│   │   └── tokens.css
│   ├── tests/
│   ├── types/
│   ├── utils/
│   │   ├── pdf/
│   │   ├── clipboard.ts
│   │   ├── downloadAll.ts
│   │   ├── links.ts
│   │   ├── qrcode.ts
│   │   ├── share.ts
│   │   ├── theme.ts
│   │   └── vcard.ts
│   ├── App.tsx
│   └── main.tsx
├── e2e/
├── docs/
├── .env.example
├── index.html
├── package.json
├── playwright.config.ts
├── tsconfig.json
├── vite.config.ts
└── vitest.config.ts
```

---

## Configuration Guides

### Team Data Configuration

Edit [`src/data/team.ts`](src/data/team.ts). All optional fields (`email`, `portfolio`, `bio`, `skills`, `education`, `contributions`, `resume`) are safely omitted in UI, PDFs, vCards, and QR codes when left `undefined`.

### Photograph Replacement Instructions

1. Optimize each developer photograph to `.webp` (recommended 400×400 px square).
2. Save files to:
   - `public/images/team/prateek-tiwari.webp`
   - `public/images/team/devansh-maheshwari.webp`
   - `public/images/team/anand-rawat.webp`
3. Until supplied, `MemberAvatar` renders crisp initials-based avatars (`PT`, `DM`, `AR`) and PDFs render vector initials badges.

### Project Screenshot Replacement Instructions

1. Place optimized `.webp` / `.png` BorderGuard AI screenshots inside `public/images/projects/`.
2. Add their relative URLs to `screenshots` in [`src/data/projects.ts`](src/data/projects.ts).

### Contact Privacy Configuration

Control public exposure of emails and phone numbers across UI cards, PDFs, vCards, and QR codes via environment variables (see [`.env.example`](.env.example)):

```env
VITE_PUBLIC_SHOW_EMAIL=true
VITE_PUBLIC_SHOW_PHONE=true
```

### Public URL Configuration

Set `VITE_SITE_URL` before building for production:

```env
VITE_SITE_URL=https://your-production-domain.vercel.app
```

When `VITE_SITE_URL` is configured (and not `localhost` / `127.0.0.1`), the build automatically injects `<link rel="canonical">`, `og:url`, and generates `dist/sitemap.xml`, while enabling Website QR and Member Profile URL QR codes.

---

## Download Functionality

All downloads run 100% client-side in the browser:
- **Complete Team Portfolio (`PDF`)**: `GLAdiators-Coders-Team-Portfolio.pdf`
- **BorderGuard AI Project Brief (`PDF`)**: `BorderGuard-AI-Project-Brief.pdf`
- **Individual Business Cards (`PDF`)**: `<FirstName>-<LastName>-Digital-Card.pdf`
- **Individual Contact Files (`VCF`)**: `<FirstName>-<LastName>.vcf`
- **Website QR (`PNG`)**: `GLAdiators-Coders-Website-QR.png` (when `VITE_SITE_URL` is set)
- **All Resources (`ZIP`)**: `GLAdiators-Coders-Resource-Kit.zip`

---

## Testing & Quality Checks

```bash
npm run typecheck
npm run lint
npm test
npm run build
npx playwright install chromium   # one-time browser download if needed
npm run test:e2e
```

---

## Static Deployment Instructions

The production output in `dist/` is purely static and compatible with Vercel, Netlify, GitHub Pages, or Cloudflare Pages. See [`docs/DEPLOYMENT_GUIDE.md`](docs/DEPLOYMENT_GUIDE.md) for step-by-step instructions.

---

## Known Limitations & Pending Configuration

- BorderGuard AI screenshots are not included in the repository and use the conceptual architecture SVG illustration until provided.
- `Anand Rawat`'s email and personal portfolio and `Prateek Tiwari`'s personal portfolio are intentionally omitted because they were not provided.
- `VITE_SITE_URL` is unset by default; website QR codes and `sitemap.xml` activate once configured with a live public URL.
