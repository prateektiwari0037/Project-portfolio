# Testing & Verification Report — GLAdiators Coders Portfolio

## 1. Automated Verification Summary

| Check | Command | Outcome | Details |
| :--- | :--- | :--- | :--- |
| Prettier Formatting | `npm run format:check` | **Passed** | All matched `.ts`, `.tsx`, `.css`, and `index.html` files conform to `.prettierrc`. |
| TypeScript Check | `npm run typecheck` (`tsc --noEmit`) | **Passed** | 0 errors. |
| ESLint | `npm run lint` (`eslint .`) | **Passed** | 0 errors, 0 warnings. |
| Unit & Component Tests | `npm test` (`vitest run`) | **Passed** | 3 test files, **17 / 17 tests passed**. |
| Production Build | `npm run build` (`tsc -b && vite build`) | **Passed** | 2,370 modules transformed in 5.43s; code-split `dist/` bundle generated. |
| End-to-End Tests | `npx playwright test --reporter=line` | **Passed** | **4 / 4 Chromium tests passed** in 9.3s against local `vite preview` build. |
| Lighthouse Audit | `npx --no-install lighthouse` | **Not Run** | Lighthouse CLI is not installed in the local environment; no scores are claimed. |

---

## 2. Unit & Component Test Breakdown (`Vitest` + `React Testing Library`)

- **`src/tests/utils.test.ts` (9 tests passed)**:
  - Verified exact team member data (`Prateek Tiwari`, `Devansh Maheshwari`, `Anand Rawat`) and missing optional fields.
  - Verified **BorderGuard AI** metadata (`repositoryUrl`, `demoUrl`, 6 features, 15 technology items, 5 architecture stages, 6 applications).
  - Verified `+91` phone normalization, `tel:` / `mailto:` link helpers, and rejection of unsafe URL protocols (`javascript:`, `data:`).
  - Verified contact visibility toggles (`showEmail: false`, `showPhone: false`) across helper outputs and vCards.
  - Verified vCard 3.0 escaping, CRLF formatting, and omission of unavailable/hidden fields.
  - Verified QR URL validation rejects `localhost` / `127.0.0.1` and resolves member deep-links (`#member-<id>`) and project demo QR URLs when configured.
  - Verified `localStorage` theme persistence (`gladiators-theme`) defaulting to `'dark'`.

- **`src/tests/pdf.test.ts` (3 tests passed)**:
  - Verified PDF preparation respects missing optional fields and contact privacy flags.
  - Generated `GLAdiators-Coders-Team-Portfolio.pdf` (`>= 4` pages), inspecting raw PDF structure (`%PDF-`), selectable text, clickable `/Subtype /Link` annotations (`/URI` for GitHub and `mailto:`), and page numbering.
  - Generated `BorderGuard-AI-Project-Brief.pdf` and all three individual `<Name>-Digital-Card.pdf` files, verifying valid PDF headers, text, and clickable links.

- **`src/tests/components.test.tsx` (5 tests passed)**:
  - Verified navigation, hero highlights, all 3 developer cards, hidden missing email/portfolio buttons, and BorderGuard AI demo/repo links.
  - Verified dark/light theme toggle and `localStorage` persistence.
  - Verified BorderGuard AI technology stack category filtering.
  - Verified accessible member profile modal opening and Escape-key dismissal.
  - Verified mobile navigation drawer opening and closing.

---

## 3. End-to-End Browser Verification (`Playwright` / Chromium)

All 4 specs in `e2e/portfolio.spec.ts` executed against the built `dist/` preview server (`http://127.0.0.1:4173`):

1. **Page Load, Links, Missing Data & Initials Fallback**:
   - Confirmed zero uncaught page errors or unexpected console errors.
   - Confirmed all 3 member cards and initials fallback avatars (`PT`, `DM`, `AR`).
   - Confirmed exact `mailto:`, `tel:+91...`, GitHub, LinkedIn, and Devansh's Portfolio URLs while verifying unavailable actions remain hidden.
2. **Theme Persistence, Clipboard Copy, QR State & Keyboard Accessibility**:
   - Confirmed default dark theme, toggle to light theme, and persistence across `page.reload()`.
   - Confirmed copy-to-clipboard toast feedback.
   - Confirmed profile modal Escape-key dismissal.
   - Confirmed Website QR modal clearly communicates unconfigured `VITE_SITE_URL` state rather than pointing to `localhost`.
3. **Responsive Layout & Mobile Drawer**:
   - Verified zero horizontal overflow (`scrollWidth <= innerWidth`) at `375px`, `768px`, and `1280px`.
   - Verified mobile drawer open, section navigation, and auto-close behavior.
4. **Real Browser Downloads & Artifact Inspection**:
   - Downloaded and inspected `GLAdiators-Coders-Team-Portfolio.pdf` (`%PDF-` header, team & project text).
   - Downloaded and inspected `BorderGuard-AI-Project-Brief.pdf`.
   - Downloaded and inspected `Prateek-Tiwari-Digital-Card.pdf`.
   - Downloaded and inspected `Anand-Rawat.vcf` (verified `FN:Anand Rawat`, `+917060918968`, and omitted `EMAIL`).

---

## 4. Production Bundle Inspection (`dist/`)

- Main application chunk: `dist/assets/index-h4KYIFEZ.js` (`426.15 kB`, `125.15 kB` gzip)
- Lazy-loaded PDF & ZIP chunks (not loaded until download click):
  - `dist/assets/jspdf.es.min-BWGWT2ev.js` (`385.37 kB`, `125.84 kB` gzip)
  - `dist/assets/html2canvas.esm-DXEQVQnt.js` (`201.04 kB`, `47.43 kB` gzip)
  - `dist/assets/jszip.min-DBtL-jPi.js` (`97.30 kB`, `30.15 kB` gzip)
- Fonts: `Space Grotesk`, `Inter`, and `JetBrains Mono` `.woff2` / `.woff` assets bundled locally.

---

## 5. External Links & Unverified External Availability

External profile URLs (`GitHub`, `LinkedIn`, `devanshmaheshwari.vercel.app`) and the BorderGuard AI live demo (`https://borderguard-ai-omega.vercel.app/`) were verified in the rendered DOM attributes, vCards, and PDF link annotations; live HTTP reachability of those external third-party hosts was not polled during local offline tests.
