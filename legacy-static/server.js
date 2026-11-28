// Northfield Academy: serves the site and forwards enquiries to WhatsApp.
// Run with:  node server.js   (no packages needed, Node 18+)
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;

/* ---- tiny .env loader (keeps secrets out of the code) ---- */
try {
  fs.readFileSync(path.join(ROOT, '.env'), 'utf8').split(/\r?\n/).forEach((line) => {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  });
} catch (e) { /* no .env file is fine */ }

const PORT = parseInt(process.env.PORT || '3000', 10);
const WA_TO = (process.env.WA_TO || '').replace(/\D/g, ''); // e.g. 919179690379
const PROVIDER = (process.env.WA_PROVIDER || '').toLowerCase(); // callmebot | meta | (empty = save only)

/* ---- WhatsApp senders ---- */
async function sendWhatsApp(text) {
  if (!PROVIDER || !WA_TO) return { sent: false, reason: 'not configured' };

  if (PROVIDER === 'callmebot') {
    const url = 'https://api.callmebot.com/whatsapp.php?phone=' + encodeURIComponent('+' + WA_TO) +
      '&text=' + encodeURIComponent(text) + '&apikey=' + encodeURIComponent(process.env.CALLMEBOT_KEY || '');
    const r = await fetch(url);
    if (!r.ok) throw new Error('CallMeBot HTTP ' + r.status + ' ' + (await r.text()).slice(0, 200));
    return { sent: true };
  }

  if (PROVIDER === 'meta') {
    const url = 'https://graph.facebook.com/v20.0/' + process.env.META_PHONE_ID + '/messages';
    const r = await fetch(url, {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + process.env.META_TOKEN, 'Content-Type': 'application/json' },
      body: JSON.stringify({ messaging_product: 'whatsapp', to: WA_TO, type: 'text', text: { body: text } }),
    });
    if (!r.ok) throw new Error('Meta HTTP ' + r.status + ' ' + (await r.text()).slice(0, 300));
    return { sent: true };
  }

  throw new Error('Unknown WA_PROVIDER: ' + PROVIDER);
}

/* ---- enquiry endpoint ---- */
const hits = new Map(); // ip -> [timestamps]; stops someone spamming your WhatsApp
function tooMany(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}
const clean = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001f]+/g, ' ').trim().slice(0, n);

async function handleEnquiry(req, res) {
  let body = '';
  for await (const chunk of req) { body += chunk; if (body.length > 10000) return json(res, 413, { ok: false }); }
  let d;
  try { d = JSON.parse(body); } catch (e) { return json(res, 400, { ok: false }); }

  if (d.website) return json(res, 200, { ok: true }); // honeypot: bots fill this, pretend success
  const ip = req.socket.remoteAddress || '';
  if (tooMany(ip)) return json(res, 429, { ok: false, error: 'Too many requests. Please try again later.' });

  const e = {
    student: clean(d.student, 80), parent: clean(d.parent, 80), phone: clean(d.phone, 20),
    grade: clean(d.grade, 20), message: clean(d.message, 500),
  };
  if (!e.student || !/^[+\d][\d\s\-()]{6,18}$/.test(e.phone)) return json(res, 400, { ok: false, error: 'Please enter a valid name and phone number.' });

  const lines = ['*New Admission Enquiry*', '', 'Student: ' + e.student];
  if (e.parent) lines.push('Parent: ' + e.parent);
  lines.push('Phone: ' + e.phone, 'Class: ' + e.grade);
  if (e.message) lines.push('Message: ' + e.message);
  const text = lines.join('\n');

  // always keep a copy, so no enquiry is lost even if WhatsApp fails
  fs.appendFile(path.join(ROOT, 'enquiries.jsonl'), JSON.stringify({ at: new Date().toISOString(), ...e }) + '\n', () => {});

  try {
    const r = await sendWhatsApp(text);
    if (!r.sent) console.warn('[enquiry] saved only (WhatsApp not configured):', e.student, e.phone);
    else console.log('[enquiry] sent to WhatsApp:', e.student);
  } catch (err) {
    console.error('[enquiry] WhatsApp FAILED (saved in enquiries.jsonl):', err.message);
  }
  json(res, 200, { ok: true });
}

function json(res, code, obj) {
  res.writeHead(code, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(obj));
}

/* ---- static files (only the site itself, never server.js / .env / enquiries) ---- */
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon' };
function serveStatic(req, res) {
  let rel = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (rel === '/') rel = '/index.html';
  const file = path.normalize(path.join(ROOT, rel));
  const inRoot = file.startsWith(ROOT + path.sep);
  const allowed = /^[\\/](css|js|images)[\\/]/.test(file.slice(ROOT.length)) || (path.dirname(file) === ROOT && file.endsWith('.html'));
  const ext = path.extname(file).toLowerCase();
  if (!inRoot || !allowed || !MIME[ext]) { res.writeHead(404); return res.end('Not found'); }
  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': MIME[ext], 'Cache-Control': 'no-cache' });
    res.end(buf);
  });
}

http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/api/enquiry') return handleEnquiry(req, res).catch(() => json(res, 500, { ok: false }));
  if (req.method === 'GET' || req.method === 'HEAD') return serveStatic(req, res);
  res.writeHead(405); res.end();
}).listen(PORT, () => {
  console.log('Site running at http://localhost:' + PORT);
  console.log(PROVIDER && WA_TO ? 'WhatsApp forwarding: ' + PROVIDER + ' -> ' + WA_TO : 'WhatsApp forwarding is OFF (enquiries are only saved to enquiries.jsonl). See .env.example');
});
