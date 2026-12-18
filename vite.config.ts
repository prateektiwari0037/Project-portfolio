import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function isConfiguredPublicUrl(url: string | undefined): url is string {
  if (!url) return false;
  try {
    const parsed = new URL(url.trim());
    const host = parsed.hostname.toLowerCase();
    return (
      (parsed.protocol === 'https:' || parsed.protocol === 'http:') &&
      host !== 'localhost' &&
      host !== '127.0.0.1' &&
      !host.endsWith('.local')
    );
  } catch {
    return false;
  }
}

function seoMetaAndSitemapPlugin(siteUrl: string | undefined): Plugin {
  const validSiteUrl = isConfiguredPublicUrl(siteUrl) ? siteUrl.replace(/\/+$/, '') : null;

  return {
    name: 'gladiators-seo-meta-and-sitemap',
    transformIndexHtml(html) {
      const canonicalTag = validSiteUrl
        ? `    <link rel="canonical" href="${validSiteUrl}/" />\n    <meta property="og:url" content="${validSiteUrl}/" />`
        : '';
      return html.replace('<!-- __CANONICAL_META__ -->', canonicalTag);
    },
    closeBundle() {
      if (!validSiteUrl) return;
      const distDir = path.resolve(process.cwd(), 'dist');
      if (!fs.existsSync(distDir)) return;
      const lastmod = new Date().toISOString().split('T')[0];
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${validSiteUrl}/</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
      fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap, 'utf8');
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), tailwindcss(), seoMetaAndSitemapPlugin(env.VITE_SITE_URL)],
    build: {
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks: {
            'react-vendor': ['react', 'react-dom'],
            'motion-vendor': ['motion'],
          },
        },
      },
    },
  };
});
