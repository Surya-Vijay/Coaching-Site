// Form handler shared by the Vite dev server and the production server.
// Receives a JSON form, saves it to enquiries.jsonl and (if configured) forwards it to Telegram or WhatsApp.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { prepareEnquiry } from '../shared/enquiry.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/* ---- tiny .env loader (keeps secrets out of the code) ---- */
try {
  fs.readFileSync(path.join(ROOT, '.env'), 'utf8').split(/\r?\n/).forEach((line) => {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  });
} catch { /* no .env file is fine */ }

export const config = {
  port: parseInt(process.env.PORT || '3000', 10),
  to: (process.env.WA_TO || '').replace(/\D/g, ''), // e.g. 919179690379
  provider: (process.env.NOTIFY_PROVIDER || process.env.WA_PROVIDER || '').toLowerCase(), // telegram | callmebot | meta | '' (save only)
};
export const forwardingOn = () => (config.provider === 'telegram'
  ? Boolean(process.env.TELEGRAM_TOKEN && process.env.TELEGRAM_CHAT_ID)
  : Boolean(config.provider && config.to));

/* ---- notification senders: Telegram, WhatsApp ---- */
async function notify(text) {
  if (!forwardingOn()) return false;

  if (config.provider === 'telegram') {
    const api = process.env.TELEGRAM_API || 'https://api.telegram.org';
    const r = await fetch(api + '/bot' + process.env.TELEGRAM_TOKEN + '/sendMessage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: process.env.TELEGRAM_CHAT_ID, text: text.replace(/\*/g, '') }), // plain text, so drop the bold markers
    });
    if (!r.ok) throw new Error('Telegram HTTP ' + r.status + ' ' + (await r.text()).slice(0, 200));
    return true;
  }

  if (config.provider === 'callmebot') {
    const url = 'https://api.callmebot.com/whatsapp.php?phone=' + encodeURIComponent('+' + config.to) +
      '&text=' + encodeURIComponent(text) + '&apikey=' + encodeURIComponent(process.env.CALLMEBOT_KEY || '');
    const r = await fetch(url);
    if (!r.ok) throw new Error('CallMeBot HTTP ' + r.status + ' ' + (await r.text()).slice(0, 200));
    return true;
  }

  if (config.provider === 'meta') {
    const r = await fetch('https://graph.facebook.com/v20.0/' + process.env.META_PHONE_ID + '/messages', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + process.env.META_TOKEN, 'Content-Type': 'application/json' },
      body: JSON.stringify({ messaging_product: 'whatsapp', to: config.to, type: 'text', text: { body: text } }),
    });
    if (!r.ok) throw new Error('Meta HTTP ' + r.status + ' ' + (await r.text()).slice(0, 300));
    return true;
  }

  throw new Error('Unknown NOTIFY_PROVIDER: ' + config.provider);
}

/* ---- simple rate limit so nobody can spam your WhatsApp ---- */
const hits = new Map(); // ip -> timestamps
function tooMany(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

function reply(res, code, obj) {
  res.writeHead(code, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(obj));
}

/* ---- the request handler (connect-style, works in Vite and plain http) ---- */
export async function enquiryMiddleware(req, res) {
  if (req.method !== 'POST') return reply(res, 405, { ok: false });
  try {
    let body = '';
    for await (const chunk of req) {
      body += chunk;
      if (body.length > 10000) return reply(res, 413, { ok: false });
    }
    let d;
    try { d = JSON.parse(body); } catch { return reply(res, 400, { ok: false }); }

    if (d.website) return reply(res, 200, { ok: true }); // honeypot: bots fill it, pretend success
    if (tooMany(req.socket.remoteAddress || '')) return reply(res, 429, { ok: false, error: 'Too many requests. Please try again later.' });

    const prepared = prepareEnquiry(d);
    if (!prepared.ok) return reply(res, prepared.status, prepared.body);
    const { kindKey, values, text } = prepared;

    // always keep a copy, so nothing is lost even if WhatsApp fails
    fs.appendFile(process.env.ENQUIRIES_FILE || path.join(ROOT, 'enquiries.jsonl'), JSON.stringify({ at: new Date().toISOString(), kind: kindKey, ...values }) + '\n', () => {});

    try {
      if (await notify(text)) console.log('[form] forwarded via ' + config.provider + ':', kindKey);
      else console.warn('[form] saved only (forwarding is off):', kindKey);
    } catch (err) {
      console.error('[form] forwarding FAILED (still saved in enquiries.jsonl):', err.message);
    }
    reply(res, 200, { ok: true });
  } catch (err) {
    console.error('[form] error:', err);
    reply(res, 500, { ok: false });
  }
}




