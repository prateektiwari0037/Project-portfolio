# Deployment Guide — GLAdiators Coders Portfolio

This application compiles to static assets (`dist/`) and requires no backend server, database, or API keys.

## Pre-Deployment Checklist

1. **Configure Environment Variables**:
   Create `.env.production` or configure your hosting provider's environment settings:
   ```env
   VITE_SITE_URL=https://your-live-domain.example.com
   VITE_PUBLIC_SHOW_EMAIL=true
   VITE_PUBLIC_SHOW_PHONE=true
   ```
   - `VITE_SITE_URL` must be an `http://` or `https://` public URL (not `localhost` or `127.0.0.1`).
   - When set, `npm run build` automatically injects `<link rel="canonical">`, `og:url`, and writes `dist/sitemap.xml`.

2. **Add Optional Visual Assets** (see [`ASSET_REQUIREMENTS.md`](ASSET_REQUIREMENTS.md)):
   - Team photos in `public/images/team/*.webp`
   - Project screenshots in `public/images/projects/`

3. **Verify Local Build**:
   ```bash
   npm run typecheck
   npm run lint
   npm test
   npm run build
   ```

## Option A: Deploy Manually to Vercel

1. Import the repository into the Vercel dashboard (or run `vercel --prod` manually when ready).
2. Framework Preset: **Vite**
3. Build Command: `npm run build`
4. Output Directory: `dist`
5. Add Environment Variables (`VITE_SITE_URL`, `VITE_PUBLIC_SHOW_EMAIL`, `VITE_PUBLIC_SHOW_PHONE`).

## Option B: Deploy Manually to Netlify

1. Connect the repository or drag-and-drop `dist/` in Netlify.
2. Build Command: `npm run build`
3. Publish Directory: `dist`
4. Add the same `VITE_*` environment variables in Site Settings → Environment Variables.

## Option C: Other Static Hosts (Cloudflare Pages / GitHub Pages)

- Build with `VITE_SITE_URL=<public-url> npm run build`.
- Serve the generated `dist/` folder as static files with `index.html` as the root entry point.
