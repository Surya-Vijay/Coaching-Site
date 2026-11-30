import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { enquiryMiddleware } from './server/enquiry.js';
import fs from 'node:fs';
import path from 'node:path';
import { BASE_PATH, ROUTES } from './server/site.js';

// Mounts the same form handler used in production, so forms also work during "npm run dev".
// "/" and "/northfield-academy" (no trailing slash) both go to the site's real address.
const toBase = (req, res, next) => {
  const p = req.url.split('?')[0];
  if (p === '/' || p === BASE_PATH.slice(0, -1)) { res.writeHead(302, { Location: BASE_PATH }); return res.end(); }
  next();
};
const formApi = {
  name: 'form-api',
  configureServer(server) { server.middlewares.use(toBase); server.middlewares.use('/api/enquiry', enquiryMiddleware); },
  configurePreviewServer(server) { server.middlewares.use(toBase); server.middlewares.use('/api/enquiry', enquiryMiddleware); },
};

// Writes dist/sitemap.xml for Google when SITE_URL (for example https://www.yourschool.com) is set in .env
const createBuildArtifacts = (cloudflareBuild) => {
  let base = BASE_PATH;
  let outDir = 'dist';
  return {
    name: 'site-build-artifacts',
    apply: 'build',
    configResolved(config) {
      base = config.base;
      outDir = config.build.outDir;
    },
    closeBundle() {
      const outputDir = path.resolve(outDir);
      if (cloudflareBuild) fs.copyFileSync(path.join(outputDir, 'index.html'), path.join(outputDir, '404.html'));

      const site = (process.env.SITE_URL || '').replace(/\/$/, '');
      if (!site) return;
      const basePath = base.endsWith('/') ? base : `${base}/`;
      const urls = ROUTES.map((route) => `  <url><loc>${site}${basePath}${route}</loc></url>`).join('\n');
      fs.writeFileSync(path.join(outputDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
    },
  };
};

export default defineConfig(({ mode }) => ({
  base: BASE_PATH, // site is served at /northfield-academy/ (edit server/site.js to rename)
  plugins: [react(), formApi, createBuildArtifacts(mode === 'cloudflare')],
  server: { port: 3000, strictPort: true },
  preview: { port: 3000, strictPort: true },
}));

