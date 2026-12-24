/* Made by tools/make_worker.py. Do not edit by hand. */
/* R.D. Sulzberger Roofing - Cloudflare Pages Function for POST "/" (v64c).
   The estimate form and the chat post here, the same way they posted to Netlify Forms before.
   This function checks the request and passes it to the private lead sheet (Google Apps Script),
   server to server. GET "/" is not touched: Cloudflare serves index.html as usual.

   Setting (Cloudflare dashboard > your Pages project > Settings > Variables and Secrets):
     CRM_ENDPOINT = the Apps Script web app address that ends in /exec  (type: Secret)
   Without it, the function answers 503 and the page opens the visitor's email app as a backup,
   so no request is lost. */

const KEEP = ["kind", "name", "phone", "email", "town", "place", "service", "need", "property", "urgency", "stage",
  "style", "size", "how_heard", "referrer", "source", "message", "page", "rid", "channel", "ref_code"];

async function onRequestPost({ request, env, waitUntil }) {
  const type = request.headers.get("content-type") || "";
  if (!type.includes("application/x-www-form-urlencoded")) return reply(415);
  const raw = await request.text();
  if (raw.length > 8000) return reply(413);

  const p = new URLSearchParams(raw);
  const form = p.get("form-name");
  if (form === "toque") return toque(p, env, waitUntil, request);
  if (form !== "estimate" && form !== "chat") return reply(400);
  if (p.get("_gotcha")) return reply(200);                       // a bot filled the hidden field: say ok, save nothing

  const lead = { form };
  for (const k of KEEP) {
    const v = p.get(k);
    if (typeof v === "string" && v.trim()) lead[k] = v.slice(0, k === "message" ? 1500 : 200);
  }
  if (!lead.rid) lead.rid = "s" + crypto.randomUUID().replace(/-/g, "").slice(0, 20);
  const digits = (lead.phone || "").replace(/\D/g, "").length;
  if (digits < 7 && !lead.email) return reply(400);

  const endpoint = (env.CRM_ENDPOINT || "").trim();
  if (!endpoint.startsWith("https://script.google.com/")) return reply(503);

  try {
    const r = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(lead),
      redirect: "follow"
    });
    const j = await r.json().catch(() => null);
    return reply(j && j.ok ? 200 : 502);
  } catch (e) {
    return reply(502);
  }
}

function reply(status) {
  return new Response(status === 204 ? null : status === 200 ? "ok" : "error", {
    status,
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
  });
}

/* A visit or a tap on call / email / Instagram / map. Answers at once and counts it in the background. */
const TOQUES = ["Visita", "Llamada", "Correo", "Instagram", "Mapa"];
function toque(p, env, waitUntil, request) {
  const kind = p.get("kind"), endpoint = (env.CRM_ENDPOINT || "").trim();
  const bot = /bot|crawl|spider|preview|headless|lighthouse/i.test(request.headers.get("user-agent") || "");
  if (!bot && TOQUES.includes(kind) && endpoint.startsWith("https://script.google.com/")) {
    const body = JSON.stringify({ form: "toque", kind, page: String(p.get("page") || "").slice(0, 80),
      channel: String(p.get("channel") || "").slice(0, 30), referrer: String(p.get("referrer") || "").slice(0, 30) });
    const job = fetch(endpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body }).catch(() => {});
    if (waitUntil) waitUntil(job);
  }
  return reply(204);
}

const RULES = [["/*", {"Content-Security-Policy": "default-src 'self'; script-src 'self' 'sha256-hDK/ZtbvUZK+z/176ySolmj2dJzUulZYYSmJcAJcY48='; style-src 'self' 'unsafe-inline'; style-src-elem 'self' ; style-src-attr 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self'; font-src 'self'; connect-src 'self'; frame-src https://www.google.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin", "Permissions-Policy": "geolocation=(self), camera=(), microphone=(), payment=(), usb=()", "X-Frame-Options": "DENY", "Strict-Transport-Security": "max-age=31536000"}], ["/fonts/*", {"Cache-Control": "public, max-age=31536000, immutable"}], ["/images/*", {"Cache-Control": "public, max-age=604800"}], ["/video/*", {"Cache-Control": "public, max-age=604800"}], ["/css/*", {"Cache-Control": "public, max-age=3600"}], ["/js/*", {"Cache-Control": "public, max-age=3600"}]];
function matches(pat, path) { return pat === "/*" || (pat.endsWith("/*") ? path.startsWith(pat.slice(0, -1)) : path === pat); }

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (request.method === "POST" && url.pathname === "/") return onRequestPost({ request, env, waitUntil: j => ctx && ctx.waitUntil(j) });
    if (url.pathname === "/_worker.js" || url.pathname === "/_headers") return new Response("Not found", { status: 404 });
    const asset = await env.ASSETS.fetch(request);
    const res = new Response(asset.body, asset);
    for (const [pat, hs] of RULES) if (matches(pat, url.pathname))
      for (const [k, v] of Object.entries(hs)) res.headers.set(k, v);
    return res;
  }
};
