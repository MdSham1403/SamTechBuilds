// Vercel Serverless Function: POST /api/send-telegram
// Receives enquiry JSON from the website and forwards it to Telegram.
// Secrets come from Vercel environment variables — never hardcode them:
//   TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID
// Open /api/send-telegram in a browser (GET) to check setup: it reports yes/no only, never the values.
// Uses only Node's built-in https module (no dependencies, no package.json needed).
const https = require("https");

const MAX = { name: 100, email: 150, phone: 30, business: 150, service: 60, budget: 60, source: 120, message: 2000 };

function sendTelegram(token, chatId, text) {
  return new Promise((resolve) => {
    const body = JSON.stringify({ chat_id: chatId, text }); // plain text: user input can never break formatting
    const req = https.request(
      {
        hostname: "api.telegram.org",
        path: `/bot${token}/sendMessage`,
        method: "POST",
        headers: { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(body) },
        timeout: 8000,
      },
      (res) => {
        let data = "";
        res.on("data", (c) => (data += c));
        res.on("end", () => {
          let parsed = {};
          try { parsed = JSON.parse(data); } catch {}
          resolve({ ok: res.statusCode >= 200 && res.statusCode < 300 && parsed.ok !== false, status: res.statusCode, description: parsed.description || "" });
        });
      }
    );
    req.on("timeout", () => req.destroy(new Error("timeout")));
    req.on("error", (e) => resolve({ ok: false, status: 0, description: `network error: ${e.message}` }));
    req.write(body);
    req.end();
  });
}

// Body may arrive parsed (Vercel parses JSON), as a string, or not at all (raw stream).
async function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") return JSON.parse(req.body || "{}");
  const raw = await new Promise((resolve, reject) => {
    let d = "";
    req.on("data", (c) => { d += c; if (d.length > 20000) req.destroy(); });
    req.on("end", () => resolve(d));
    req.on("error", reject);
  });
  return JSON.parse(raw || "{}");
}

function send(res, status, obj) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(obj));
}

module.exports = async (req, res) => {
  try {
    // Trim whitespace and stray quotes — a very common copy-paste problem in env var values.
    const envVal = (k) => (process.env[k] || "").trim().replace(/^["']|["']$/g, "").trim();
    const token = envVal("TELEGRAM_BOT_TOKEN");
    const chatId = envVal("TELEGRAM_CHAT_ID");

    if (req.method === "GET") {
      return send(res, 200, { ok: true, function: "running", platform: "vercel", TELEGRAM_BOT_TOKEN_set: !!token, TELEGRAM_CHAT_ID_set: !!chatId, node: process.version });
    }
    if (req.method !== "POST") { res.setHeader("Allow", "GET, POST"); return send(res, 405, { ok: false, error: "Method not allowed" }); }

    if (!token || !chatId) {
      console.error("TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID are not set");
      return send(res, 503, { ok: false, error: "Notifications are not configured" });
    }

    let data;
    try { data = await readBody(req); } catch { return send(res, 400, { ok: false, error: "Invalid request" }); }

    if (data["bot-field"]) return send(res, 200, { ok: true }); // honeypot: pretend success to bots

    const clean = (k, keepNewlines) => {
      let v = String(data[k] ?? "");
      v = keepNewlines ? v.replace(/[^\S\n]+/g, " ") : v.replace(/\s+/g, " ");
      return v.replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").trim().slice(0, MAX[k]);
    };
    const f = {
      name: clean("name"), email: clean("email"), phone: clean("phone"), business: clean("business"),
      service: clean("service"), budget: clean("budget"), source: clean("source"), message: clean("message", true),
    };
    // An email OR a phone/WhatsApp number is enough to reply.
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email);
    const digits = f.phone.replace(/\D/g, "");
    const phoneOk = digits.length >= 10 && digits.length <= 15;
    if (f.name.length < 2 || (f.email && !emailOk) || (!emailOk && !phoneOk) || f.message.length < 10) {
      return send(res, 400, { ok: false, error: "Please check the form fields" });
    }

    const text = [
      "🚀 New project enquiry — Sam Tech Builds", "",
      `👤 Name: ${f.name}`, `📧 Email: ${f.email || "—"}`, `📱 WhatsApp/phone: ${f.phone || "—"}`,
      `💼 Business: ${f.business || "—"}`, `💻 Service: ${f.service || "—"}`,
      `💰 Budget: ${f.budget || "—"}`, `🔗 Source: ${f.source || "Website"}`, "", "📂 Message:", f.message,
    ].join("\n");

    const r = await sendTelegram(token, chatId, text);
    if (!r.ok) {
      // e.g. "Unauthorized" = bad token, "Bad Request: chat not found" = bad chat ID
      console.error("Telegram delivery failed:", r.status, r.description);
      return send(res, 502, { ok: false, error: "Could not deliver notification" });
    }
    return send(res, 200, { ok: true });
  } catch (err) {
    console.error("Unexpected function error:", err && err.message);
    return send(res, 500, { ok: false, error: "Server error" });
  }
};
