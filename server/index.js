// Production server: serves the built site (dist/) and the form API.
//   npm run build   then   npm start
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { enquiryMiddleware, config, forwardingOn } from './enquiry.js';
import { BASE_PATH, ROUTES } from './site.js';

const DIST = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.json': 'application/json', '.map': 'application/json',
};

if (!fs.existsSync(path.join(DIST, 'index.html'))) {
  console.error('dist/ not found. Run "npm run build" first.');
  process.exit(1);
}

function serve(req, res) {
  let urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname);

  // the whole site lives under BASE_PATH (e.g. /northfield-academy/)
  const bare = BASE_PATH.slice(0, -1);
  if (urlPath === '/' || urlPath === bare) { res.writeHead(302, { Location: BASE_PATH }); return res.end(); }
  if (!urlPath.startsWith(BASE_PATH)) { res.writeHead(404); return res.end('Not found'); }
  urlPath = '/' + urlPath.slice(BASE_PATH.length);

  let status = 200;
  let file = path.normalize(path.join(DIST, urlPath));
  if (!file.startsWith(DIST + path.sep) && file !== DIST) { res.writeHead(404); return res.end('Not found'); }

  const isAsset = path.extname(file) !== '';
  if (!isAsset || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    if (isAsset) { res.writeHead(404); return res.end('Not found'); }
    file = path.join(DIST, 'index.html'); // single-page app: every page route gets index.html
    const known = ROUTES.includes(urlPath.replace(/^\/|\/$/g, ''));
    status = known ? 200 : 404; // unknown address: browsers and Google see a real 404
  }
  const ext = path.extname(file).toLowerCase();
  res.writeHead(status, {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Cache-Control': file.includes(path.sep + 'assets' + path.sep) ? 'public, max-age=31536000, immutable' : 'no-cache',
  });
  fs.createReadStream(file).pipe(res);
}

http.createServer((req, res) => {
  if (req.url.split('?')[0] === '/api/enquiry') return enquiryMiddleware(req, res);
  if (req.method === 'GET' || req.method === 'HEAD') return serve(req, res);
  res.writeHead(405); res.end();
}).listen(config.port, () => {
  console.log('Site running at http://localhost:' + config.port + BASE_PATH);
  console.log(forwardingOn() ? 'Enquiry forwarding: ' + config.provider : 'Enquiry forwarding is OFF (forms are only saved to enquiries.jsonl). See .env.example');
});


