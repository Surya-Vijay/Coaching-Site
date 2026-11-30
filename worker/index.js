import { prepareEnquiry } from '../shared/enquiry.js';
import { ROUTES } from '../server/site.js';

const MAX_BODY_LENGTH = 10000;
const MAX_BODY_BYTES = 40000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT = 5;
const hits = new Map();

function jsonResponse(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}

function tooMany(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((timestamp) => now - timestamp < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT;
}

async function readBody(request) {
  const reader = request.body?.getReader();
  if (!reader) return { text: '' };

  const decoder = new TextDecoder();
  let text = '';
  let byteLength = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      byteLength += value.byteLength;
      if (byteLength > MAX_BODY_BYTES) return { tooLarge: true };
      text += decoder.decode(value, { stream: true });
      if (text.length > MAX_BODY_LENGTH) return { tooLarge: true };
    }
    text += decoder.decode();
    return text.length > MAX_BODY_LENGTH ? { tooLarge: true } : { text };
  } finally {
    reader.releaseLock();
  }
}

function providerFor(env) {
  return String(env.NOTIFY_PROVIDER || env.WA_PROVIDER || 'telegram').toLowerCase();
}

function providerConfigured(provider, env) {
  if (provider === 'telegram') return Boolean(env.TELEGRAM_TOKEN && env.TELEGRAM_CHAT_ID);
  if (provider === 'callmebot') return Boolean(env.WA_TO && env.CALLMEBOT_KEY);
  if (provider === 'meta') return Boolean(env.WA_TO && env.META_PHONE_ID && env.META_TOKEN);
  return false;
}

async function notify(text, provider, env, fetchImpl) {
  if (provider === 'telegram') {
    const api = env.TELEGRAM_API || 'https://api.telegram.org';
    const response = await fetchImpl(api + '/bot' + env.TELEGRAM_TOKEN + '/sendMessage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: env.TELEGRAM_CHAT_ID,
        text: text.replace(/\*/g, ''),
      }),
    });
    if (!response.ok || !(await response.json()).ok) throw new Error('Telegram delivery failed');
    return;
  }

  if (provider === 'callmebot') {
    const url = 'https://api.callmebot.com/whatsapp.php?phone=' + encodeURIComponent('+' + String(env.WA_TO).replace(/\D/g, '')) +
      '&text=' + encodeURIComponent(text) + '&apikey=' + encodeURIComponent(env.CALLMEBOT_KEY);
    const response = await fetchImpl(url);
    if (!response.ok) throw new Error('CallMeBot delivery failed');
    return;
  }

  if (provider === 'meta') {
    const response = await fetchImpl('https://graph.facebook.com/v20.0/' + env.META_PHONE_ID + '/messages', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + env.META_TOKEN, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: String(env.WA_TO).replace(/\D/g, ''),
        type: 'text',
        text: { body: text },
      }),
    });
    if (!response.ok) throw new Error('Meta delivery failed');
    return;
  }

  throw new Error('Unsupported notification provider');
}

export async function handleEnquiryRequest(request, env, fetchImpl = fetch) {
  if (request.method !== 'POST') return jsonResponse(405, { ok: false });

  try {
    const body = await readBody(request);
    if (body.tooLarge) return jsonResponse(413, { ok: false });

    let data;
    try {
      data = JSON.parse(body.text);
    } catch {
      return jsonResponse(400, { ok: false });
    }

    if (data && typeof data === 'object' && data.website) return jsonResponse(200, { ok: true });
    if (!data || typeof data !== 'object' || Array.isArray(data)) return jsonResponse(400, { ok: false });

    const ip = request.headers.get('CF-Connecting-IP') || '';
    if (tooMany(ip)) return jsonResponse(429, { ok: false, error: 'Too many requests. Please try again later.' });

    const prepared = prepareEnquiry(data);
    if (!prepared.ok) return jsonResponse(prepared.status, prepared.body);

    const provider = providerFor(env);
    if (!providerConfigured(provider, env)) {
      return jsonResponse(503, { ok: false, error: 'Notifications are not configured. Please try again later.' });
    }

    try {
      await notify(prepared.text, provider, env, fetchImpl);
    } catch (error) {
      console.error('[form] notification failed:', provider, error instanceof Error ? error.name : 'UnknownError');
      return jsonResponse(502, { ok: false, error: 'We could not deliver your message. Please try again.' });
    }

    return jsonResponse(200, { ok: true });
  } catch (error) {
    console.error('[form] request failed:', error instanceof Error ? error.name : 'UnknownError');
    return jsonResponse(500, { ok: false });
  }
}

function isKnownPage(pathname) {
  const route = pathname.replace(/^\/|\/$/g, '');
  return ROUTES.includes(route);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/enquiry') return handleEnquiryRequest(request, env);
    if (url.pathname.startsWith('/api/')) return jsonResponse(404, { ok: false });

    if ((request.method === 'GET' || request.method === 'HEAD') && isKnownPage(url.pathname)) {
      return env.ASSETS.fetch(new Request(new URL('/index.html', url), request));
    }
    return env.ASSETS.fetch(request);
  },
};
