import assert from 'node:assert/strict';
import test from 'node:test';
import worker, { handleEnquiryRequest } from '../worker/index.js';

const telegramEnv = {
  NOTIFY_PROVIDER: 'telegram',
  TELEGRAM_TOKEN: 'test-token',
  TELEGRAM_CHAT_ID: 'test-chat',
};

function enquiryRequest(data, ip = '192.0.2.1') {
  return new Request('https://example.test/api/enquiry', {
    method: 'POST',
    headers: { 'CF-Connecting-IP': ip, 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}

test('valid enquiry sends Telegram message without exposing credentials', async () => {
  let sent;
  const response = await handleEnquiryRequest(enquiryRequest({
    kind: 'enquiry',
    student: 'A Student',
    phone: '9876543210',
    grade: 'Grade 10',
  }), telegramEnv, async (url, options) => {
    sent = { url, body: JSON.parse(options.body) };
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  });

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
  assert.equal(sent.url, 'https://api.telegram.org/bottest-token/sendMessage');
  assert.equal(sent.body.chat_id, 'test-chat');
  assert.match(sent.body.text, /Phone: \+91 9876543210/);
  assert.doesNotMatch(sent.body.text, /test-token|test-chat/);
});

test('invalid form is rejected before sending a notification', async () => {
  let sent = false;
  const response = await handleEnquiryRequest(enquiryRequest({
    kind: 'contact',
    name: 'A Student',
    email: 'not-an-email',
    message: 'Hello',
  }, '192.0.2.2'), telegramEnv, async () => {
    sent = true;
    return new Response('{}');
  });

  assert.equal(response.status, 400);
  assert.equal(sent, false);
  assert.equal((await response.json()).error, 'Please enter a valid email address.');
});

test('Telegram failure is reported instead of returning success', async () => {
  const originalError = console.error;
  console.error = () => {};
  let response;
  try {
    response = await handleEnquiryRequest(enquiryRequest({
      kind: 'enquiry',
      student: 'A Student',
      phone: '9876543210',
    }, '192.0.2.3'), telegramEnv, async () => new Response('{}', { status: 500 }));
  } finally {
    console.error = originalError;
  }

  assert.equal(response.status, 502);
  assert.deepEqual(await response.json(), {
    ok: false,
    error: 'We could not deliver your message. Please try again.',
  });
});

test('CallMeBot provider sends to the configured destination', async () => {
  const env = {
    NOTIFY_PROVIDER: 'callmebot',
    WA_TO: '+919876543210',
    CALLMEBOT_KEY: 'test-key',
  };
  let sentUrl;
  const response = await handleEnquiryRequest(enquiryRequest({
    kind: 'enquiry',
    student: 'A Student',
    phone: '9876543210',
  }, '192.0.2.4'), env, async (url) => {
    sentUrl = new URL(url);
    return new Response('sent', { status: 200 });
  });

  assert.equal(response.status, 200);
  assert.equal(sentUrl.hostname, 'api.callmebot.com');
  assert.equal(sentUrl.searchParams.get('phone'), '+919876543210');
  assert.equal(sentUrl.searchParams.get('apikey'), 'test-key');
});

test('Meta provider sends a WhatsApp text message with its secret authorization', async () => {
  const env = {
    NOTIFY_PROVIDER: 'meta',
    WA_TO: '+919876543210',
    META_PHONE_ID: 'test-phone-id',
    META_TOKEN: 'test-token',
  };
  let sent;
  const response = await handleEnquiryRequest(enquiryRequest({
    kind: 'enquiry',
    student: 'A Student',
    phone: '9876543210',
  }, '192.0.2.5'), env, async (url, options) => {
    sent = { url, options };
    return new Response('{}', { status: 200 });
  });

  assert.equal(response.status, 200);
  assert.equal(sent.url, 'https://graph.facebook.com/v20.0/test-phone-id/messages');
  assert.equal(sent.options.headers.Authorization, 'Bearer test-token');
  assert.equal(JSON.parse(sent.options.body).messaging_product, 'whatsapp');
});

test('missing Telegram secrets produce an explicit configuration error', async () => {
  let sent = false;
  const response = await handleEnquiryRequest(enquiryRequest({
    kind: 'enquiry',
    student: 'A Student',
    phone: '9876543210',
  }, '192.0.2.6'), { NOTIFY_PROVIDER: 'telegram' }, async () => {
    sent = true;
    return new Response('{}');
  });

  assert.equal(response.status, 503);
  assert.equal(sent, false);
  assert.deepEqual(await response.json(), {
    ok: false,
    error: 'Notifications are not configured. Please try again later.',
  });
});

test('honeypot is accepted without delivery and oversized bodies are rejected', async () => {
  let sent = false;
  const honeypot = await handleEnquiryRequest(enquiryRequest({ website: 'filled' }, '192.0.2.7'), {}, async () => {
    sent = true;
    return new Response('{}');
  });
  const oversized = await handleEnquiryRequest(enquiryRequest({
    kind: 'contact',
    name: 'A Student',
    email: 'student@example.com',
    message: 'x'.repeat(10000),
  }, '192.0.2.8'), telegramEnv, async () => {
    sent = true;
    return new Response('{}');
  });

  assert.equal(honeypot.status, 200);
  assert.equal(oversized.status, 413);
  assert.equal(sent, false);
});

test('known client routes serve the SPA shell and unknown routes use asset 404 handling', async () => {
  const requests = [];
  const env = {
    ASSETS: {
      fetch: async (request) => {
        const pathname = new URL(request.url).pathname;
        requests.push(pathname);
        return new Response('asset', { status: pathname === '/index.html' ? 200 : 404 });
      },
    },
  };

  const known = await worker.fetch(new Request('https://example.test/about'), env);
  const unknown = await worker.fetch(new Request('https://example.test/not-a-route'), env);

  assert.equal(known.status, 200);
  assert.equal(unknown.status, 404);
  assert.deepEqual(requests, ['/index.html', '/not-a-route']);
});
