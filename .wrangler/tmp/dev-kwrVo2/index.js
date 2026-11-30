var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// shared/enquiry.js
var KINDS = {
  enquiry: {
    title: "New Admission Enquiry",
    fields: [["student", "Student", 80, true], ["parent", "Parent", 80], ["phone", "Phone", 20, true, "phone"], ["grade", "Class", 20], ["message", "Message", 500]]
  },
  contact: {
    title: "New Contact Message",
    fields: [["name", "Name", 80, true], ["email", "Email", 120, true, "email"], ["message", "Message", 800, true]]
  },
  career: {
    title: "New Job Application",
    fields: [["name", "Name", 80, true], ["email", "Email", 120, true, "email"], ["position", "Position", 60], ["message", "Cover note", 800]]
  }
};
var CHECKS = {
  phone: /* @__PURE__ */ __name((value) => {
    const match = value.replace(/[\s\-()]/g, "").match(/^(?:\+91|91|0)?([6-9]\d{9})$/);
    return match ? "+91 " + match[1] : null;
  }, "phone"),
  email: /* @__PURE__ */ __name((value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? value : null, "email")
};
var CHECK_MESSAGES = {
  phone: "Please enter a valid 10-digit mobile number (it starts with 6, 7, 8 or 9).",
  email: "Please enter a valid email address."
};
var clean = /* @__PURE__ */ __name((value, maxLength) => String(value ?? "").replace(/[\u0000-\u001f]+/g, " ").trim().slice(0, maxLength), "clean");
function prepareEnquiry(data) {
  const kindKey = data.kind || "enquiry";
  const kind = Object.hasOwn(KINDS, kindKey) ? KINDS[kindKey] : null;
  if (!kind) return { ok: false, status: 400, body: { ok: false } };
  const values = {};
  for (const [key, , maxLength, required, check] of kind.fields) {
    let value = clean(data[key], maxLength);
    if (required && !value) {
      return { ok: false, status: 400, body: { ok: false, error: "Please fill in all required fields." } };
    }
    if (value && check) {
      const fixed = CHECKS[check](value);
      if (!fixed) return { ok: false, status: 400, body: { ok: false, error: CHECK_MESSAGES[check] } };
      value = fixed;
    }
    values[key] = value;
  }
  const lines = ["*" + kind.title + "*", ""];
  kind.fields.forEach(([key, label]) => values[key] && lines.push(label + ": " + values[key]));
  return { ok: true, kindKey, kind, values, text: lines.join("\n") };
}
__name(prepareEnquiry, "prepareEnquiry");

// server/site.js
var ROUTES = ["", "about", "admission", "student-corner", "facilities", "gallery", "career", "contact", "privacy"];

// worker/index.js
var MAX_BODY_LENGTH = 1e4;
var MAX_BODY_BYTES = 4e4;
var RATE_WINDOW_MS = 10 * 60 * 1e3;
var RATE_LIMIT = 5;
var hits = /* @__PURE__ */ new Map();
function jsonResponse(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" }
  });
}
__name(jsonResponse, "jsonResponse");
function tooMany(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((timestamp) => now - timestamp < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT;
}
__name(tooMany, "tooMany");
async function readBody(request) {
  const reader = request.body?.getReader();
  if (!reader) return { text: "" };
  const decoder = new TextDecoder();
  let text = "";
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
__name(readBody, "readBody");
function providerFor(env) {
  return String(env.NOTIFY_PROVIDER || env.WA_PROVIDER || "telegram").toLowerCase();
}
__name(providerFor, "providerFor");
function providerConfigured(provider, env) {
  if (provider === "telegram") return Boolean(env.TELEGRAM_TOKEN && env.TELEGRAM_CHAT_ID);
  if (provider === "callmebot") return Boolean(env.WA_TO && env.CALLMEBOT_KEY);
  if (provider === "meta") return Boolean(env.WA_TO && env.META_PHONE_ID && env.META_TOKEN);
  return false;
}
__name(providerConfigured, "providerConfigured");
async function notify(text, provider, env, fetchImpl) {
  if (provider === "telegram") {
    const api = env.TELEGRAM_API || "https://api.telegram.org";
    const response = await fetchImpl(api + "/bot" + env.TELEGRAM_TOKEN + "/sendMessage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: env.TELEGRAM_CHAT_ID,
        text: text.replace(/\*/g, "")
      })
    });
    if (!response.ok || !(await response.json()).ok) throw new Error("Telegram delivery failed");
    return;
  }
  if (provider === "callmebot") {
    const url = "https://api.callmebot.com/whatsapp.php?phone=" + encodeURIComponent("+" + String(env.WA_TO).replace(/\D/g, "")) + "&text=" + encodeURIComponent(text) + "&apikey=" + encodeURIComponent(env.CALLMEBOT_KEY);
    const response = await fetchImpl(url);
    if (!response.ok) throw new Error("CallMeBot delivery failed");
    return;
  }
  if (provider === "meta") {
    const response = await fetchImpl("https://graph.facebook.com/v20.0/" + env.META_PHONE_ID + "/messages", {
      method: "POST",
      headers: { Authorization: "Bearer " + env.META_TOKEN, "Content-Type": "application/json" },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: String(env.WA_TO).replace(/\D/g, ""),
        type: "text",
        text: { body: text }
      })
    });
    if (!response.ok) throw new Error("Meta delivery failed");
    return;
  }
  throw new Error("Unsupported notification provider");
}
__name(notify, "notify");
async function handleEnquiryRequest(request, env, fetchImpl = fetch) {
  if (request.method !== "POST") return jsonResponse(405, { ok: false });
  try {
    const body = await readBody(request);
    if (body.tooLarge) return jsonResponse(413, { ok: false });
    let data;
    try {
      data = JSON.parse(body.text);
    } catch {
      return jsonResponse(400, { ok: false });
    }
    if (data && typeof data === "object" && data.website) return jsonResponse(200, { ok: true });
    if (!data || typeof data !== "object" || Array.isArray(data)) return jsonResponse(400, { ok: false });
    const ip = request.headers.get("CF-Connecting-IP") || "";
    if (tooMany(ip)) return jsonResponse(429, { ok: false, error: "Too many requests. Please try again later." });
    const prepared = prepareEnquiry(data);
    if (!prepared.ok) return jsonResponse(prepared.status, prepared.body);
    const provider = providerFor(env);
    if (!providerConfigured(provider, env)) {
      return jsonResponse(503, { ok: false, error: "Notifications are not configured. Please try again later." });
    }
    try {
      await notify(prepared.text, provider, env, fetchImpl);
    } catch (error) {
      console.error("[form] notification failed:", provider, error instanceof Error ? error.name : "UnknownError");
      return jsonResponse(502, { ok: false, error: "We could not deliver your message. Please try again." });
    }
    return jsonResponse(200, { ok: true });
  } catch (error) {
    console.error("[form] request failed:", error instanceof Error ? error.name : "UnknownError");
    return jsonResponse(500, { ok: false });
  }
}
__name(handleEnquiryRequest, "handleEnquiryRequest");
function isKnownPage(pathname) {
  const route = pathname.replace(/^\/|\/$/g, "");
  return ROUTES.includes(route);
}
__name(isKnownPage, "isKnownPage");
var worker_default = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/enquiry") return handleEnquiryRequest(request, env);
    if (url.pathname.startsWith("/api/")) return jsonResponse(404, { ok: false });
    if ((request.method === "GET" || request.method === "HEAD") && isKnownPage(url.pathname)) {
      return env.ASSETS.fetch(new Request(new URL("/index.html", url), request));
    }
    return env.ASSETS.fetch(request);
  }
};

// node_modules/wrangler/templates/middleware/middleware-ensure-req-body-drained.ts
var drainBody = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default = drainBody;

// node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts
function reduceError(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError(e.cause)
  };
}
__name(reduceError, "reduceError");
var jsonError = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } catch (e) {
    const error = reduceError(e);
    const body = JSON.stringify(error);
    const headers = {
      "Content-Type": "application/json",
      "MF-Experimental-Error-Stack": "true"
    };
    const encoded = encodeURIComponent(body);
    if (encoded.length <= 8192) {
      headers["MF-Experimental-Error-Stack-Payload"] = encoded;
    }
    return new Response(body, { status: 500, headers });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default = jsonError;

// .wrangler/tmp/bundle-VF5QhW/middleware-insertion-facade.js
var __INTERNAL_WRANGLER_MIDDLEWARE__ = [
  middleware_ensure_req_body_drained_default,
  middleware_miniflare3_json_error_default
];
var middleware_insertion_facade_default = worker_default;

// node_modules/wrangler/templates/middleware/common.ts
var __facade_middleware__ = [];
function __facade_register__(...args) {
  __facade_middleware__.push(...args.flat());
}
__name(__facade_register__, "__facade_register__");
function __facade_invokeChain__(request, env, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env, ctx, middlewareCtx);
}
__name(__facade_invokeChain__, "__facade_invokeChain__");
function __facade_invoke__(request, env, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__(request, env, ctx, dispatch, [
    ...__facade_middleware__,
    finalMiddleware
  ]);
}
__name(__facade_invoke__, "__facade_invoke__");

// .wrangler/tmp/bundle-VF5QhW/middleware-loader.entry.ts
var __Facade_ScheduledController__ = class ___Facade_ScheduledController__ {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  scheduledTime;
  cron;
  static {
    __name(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name(function(request, env, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env, ctx) {
      const dispatcher = /* @__PURE__ */ __name(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__(request, env, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler, "wrapExportedHandler");
function wrapWorkerEntrypoint(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name((request, env, ctx) => {
      this.env = env;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY;
if (typeof middleware_insertion_facade_default === "object") {
  WRAPPED_ENTRY = wrapExportedHandler(middleware_insertion_facade_default);
} else if (typeof middleware_insertion_facade_default === "function") {
  WRAPPED_ENTRY = wrapWorkerEntrypoint(middleware_insertion_facade_default);
}
var middleware_loader_entry_default = WRAPPED_ENTRY;
export {
  __INTERNAL_WRANGLER_MIDDLEWARE__,
  middleware_loader_entry_default as default,
  handleEnquiryRequest
};
//# sourceMappingURL=index.js.map
