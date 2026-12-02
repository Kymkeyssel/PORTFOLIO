import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath, URL } from 'node:url';

// Public routes listed in the generated sitemap.
const ROUTES = [
  '/', '/expertises', '/a-propos', '/contact',
  ...['dev', 'design', 'uiux', 'devops', 'ai'].map((d) => `/expertises/${d}`),
  ...['one4all-connect', 'az-pulse', 'az-orienta-ai', 'la-mej', 'ecoair', 'portfolio-hermes', 'identites-visuelles'].map(
    (s) => `/projets/${s}`
  ),
];

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  // Site URL used for og:url, og:image, canonical, sitemap and robots.txt.
  // Set VITE_SITE_URL once the site has its address; on Vercel the production URL is picked up automatically.
  const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const siteUrl = (
    env.VITE_SITE_URL ||
    (vercelUrl ? `https://${vercelUrl}` : '') ||
    process.env.URL || // Netlify
    'http://localhost:5173'
  ).replace(/\/$/, '');

  return {
    // Polling: the H: drive does not always emit file-change events, so edits could go unseen.
    server: { port: 5173, watch: { usePolling: true, interval: 300 } },
    plugins: [
      react(),
      {
        name: 'portfolio-site-url',
        transformIndexHtml(html) {
          return html.replaceAll('__SITE_URL__', siteUrl);
        },
      },
      {
        name: 'portfolio-sitemap',
        apply: 'build',
        closeBundle() {
          const out = resolve(process.cwd(), 'dist');
          const today = new Date().toISOString().slice(0, 10);
          const urls = ROUTES.map(
            (r) => `  <url><loc>${siteUrl}${r}</loc><lastmod>${today}</lastmod></url>`
          ).join('\n');
          writeFileSync(
            resolve(out, 'sitemap.xml'),
            `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
          );
          writeFileSync(resolve(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
        },
      },
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    optimizeDeps: {
      exclude: ['lucide-react'],
    },
  };
});
