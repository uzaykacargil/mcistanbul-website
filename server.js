"use strict";

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const { KitchenStore } = require("./lib/store");
const {
  buildPlainTextReceipt,
  buildStarMarkup,
  buildStarPRNTBuffer,
  buildEscPosBuffer
} = require("./lib/receipt");
const {
  verifyMetaSignature,
  extractInboundMessages,
  parseOrderFromWhatsApp,
  sendAutoReply
} = require("./lib/whatsapp");
const { sendToLanPrinter } = require("./lib/lan-printer");
const { resolveDeliveryTown } = require("./lib/delivery");

// ─────────────────────────────────────────────
// 1. Minimal .env Loader (zero dependencies)
// ─────────────────────────────────────────────
function loadEnvFile() {
  const envPath = path.join(__dirname, ".env");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIdx = line.indexOf("=");
    if (eqIdx <= 0) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = val;
    }
  }
}
loadEnvFile();

const CONFIG = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || "development",
  restaurantName: process.env.RESTAURANT_NAME || "MC Istanbul",
  whatsappNumber: (process.env.WHATSAPP_NUMBER || "4967829898691").replace(/\D/g, ""),
  restaurantPhone: process.env.RESTAURANT_PHONE || "06782 / 98 98 691",
  restaurantEmail: process.env.RESTAURANT_EMAIL || "info@mcistanbulkebap.de",
  publicBaseUrl: (process.env.PUBLIC_BASE_URL || "https://mcistanbulkebap.de").replace(/\/+$/, ""),
  allowOrdersAnytime: String(process.env.ALLOW_ORDERS_ANYTIME || "true").toLowerCase() === "true",
  recaptchaSiteKey: process.env.RECAPTCHA_SITE_KEY || "",

  whatsappVerifyToken: process.env.WHATSAPP_VERIFY_TOKEN || "mcistanbul-verify-2026",
  whatsappAppSecret: process.env.WHATSAPP_APP_SECRET || "",
  whatsappAccessToken: process.env.WHATSAPP_ACCESS_TOKEN || "",
  whatsappPhoneNumberId: process.env.WHATSAPP_PHONE_NUMBER_ID || "",
  autoReplyEnabled: String(process.env.AUTO_REPLY_ENABLED || "false").toLowerCase() === "true",

  // Admin-only password for /kitchen (in production, MUST be explicitly set — never falls back to weak default!)
  kitchenPassword: (process.env.KITCHEN_PASSWORD || process.env.KITCHEN_PIN || (process.env.NODE_ENV === "production" ? "" : "1234")).trim(),
  sessionSecret: process.env.SESSION_SECRET || crypto.randomBytes(32).toString("hex"),
  printerApiKey: process.env.PRINTER_API_KEY || "",
  printFilterMode: process.env.PRINT_FILTER_MODE === "all" ? "all" : "structured",
  printCopies: Math.max(1, Math.min(3, Number(process.env.PRINT_COPIES) || 1)),
  printerBuzzer: String(process.env.PRINTER_BUZZER || "true").toLowerCase() !== "false",
  lanPrinterIp: (process.env.LAN_PRINTER_IP || "").trim(),
  lanPrinterPort: Number(process.env.LAN_PRINTER_PORT) || 9100
};

const PUBLIC_DIR = path.join(__dirname, "public");
const MAX_BODY_BYTES = 256 * 1024; // 256 KB

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8"
};

const store = new KitchenStore({
  printFilterMode: CONFIG.printFilterMode,
  printCopies: CONFIG.printCopies,
  printerBuzzer: CONFIG.printerBuzzer,
  autoReplyEnabled: CONFIG.autoReplyEnabled
});

// ─────────────────────────────────────────────
// 2. HTTP & SECURITY HELPERS
// ─────────────────────────────────────────────
const SESSION_COOKIE_NAME = "mc_kitchen_session";
const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours
const LOGIN_MAX_ATTEMPTS = 5;
const LOGIN_LOCKOUT_MS = 15 * 60 * 1000; // 15 minutes
const loginAttemptsByIp = new Map();

function getClientIp(req) {
  const fwd = req.headers["x-forwarded-for"];
  if (typeof fwd === "string" && fwd.trim()) return fwd.split(",")[0].trim();
  return req.socket?.remoteAddress || "unknown";
}

function getRateLimitStatus(ip) {
  const rec = loginAttemptsByIp.get(ip);
  if (!rec) return { blocked: false, remainingSec: 0 };
  const now = Date.now();
  if (rec.lockedUntil && now < rec.lockedUntil) {
    return { blocked: true, remainingSec: Math.ceil((rec.lockedUntil - now) / 1000) };
  }
  if (rec.lockedUntil && now >= rec.lockedUntil) {
    loginAttemptsByIp.delete(ip);
  }
  return { blocked: false, remainingSec: 0 };
}

function recordFailedLogin(ip) {
  const now = Date.now();
  const rec = loginAttemptsByIp.get(ip) || { count: 0, lockedUntil: 0 };
  rec.count += 1;
  if (rec.count >= LOGIN_MAX_ATTEMPTS) {
    rec.lockedUntil = now + LOGIN_LOCKOUT_MS;
    store.addLog("error", `Guvenlik kilidi: ${ip} adresinden ${rec.count} hatali giris (15 dk engellendi)`);
  }
  loginAttemptsByIp.set(ip, rec);
}

function clearFailedLogin(ip) {
  loginAttemptsByIp.delete(ip);
}

function parseCookies(req) {
  const header = req.headers.cookie || "";
  const out = {};
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx <= 0) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    out[k] = decodeURIComponent(v);
  }
  return out;
}

function createKitchenSessionToken() {
  const exp = Date.now() + SESSION_TTL_MS;
  const nonce = crypto.randomBytes(12).toString("hex");
  const payload = `${exp}.${nonce}`;
  const sig = crypto.createHmac("sha256", CONFIG.sessionSecret).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

function verifyKitchenSessionToken(token) {
  if (!token || typeof token !== "string") return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [expStr, nonce, sig] = parts;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || Date.now() > exp) return false;
  const expectedSig = crypto
    .createHmac("sha256", CONFIG.sessionSecret)
    .update(`${expStr}.${nonce}`)
    .digest("hex");
  return safeEqual(sig, expectedSig);
}

function buildSessionCookieHeader(req, token, clear = false) {
  const isHttps =
    req.headers["x-forwarded-proto"] === "https" || CONFIG.nodeEnv === "production";
  const attrs = [
    `${SESSION_COOKIE_NAME}=${clear ? "" : encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Strict",
    clear ? "Max-Age=0" : `Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}`
  ];
  if (isHttps) attrs.push("Secure");
  return attrs.join("; ");
}

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a || ""), "utf8");
  const bufB = Buffer.from(String(b || ""), "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function sendJson(res, status, data, extraHeaders = {}) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...extraHeaders
  });
  res.end(body);
}

function sendText(res, status, text, contentType = "text/plain; charset=utf-8") {
  res.writeHead(status, {
    "Content-Type": contentType,
    "Cache-Control": "no-store"
  });
  res.end(text);
}

function readRawBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > MAX_BODY_BYTES) {
        reject(new Error("Payload too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

async function readJsonBody(req) {
  const raw = await readRawBody(req);
  if (!raw.length) return { raw, json: {} };
  try {
    return { raw, json: JSON.parse(raw.toString("utf8")) };
  } catch {
    return { raw, json: null };
  }
}

function isKitchenPasswordConfigured() {
  if (!CONFIG.kitchenPassword) return false;
  if (CONFIG.nodeEnv === "production" && CONFIG.kitchenPassword === "1234") return false;
  return true;
}

function isKitchenAuthorized(req) {
  if (!isKitchenPasswordConfigured()) return false;
  // 1) Signed HttpOnly session cookie (browser /kitchen & SSE)
  const cookies = parseCookies(req);
  if (verifyKitchenSessionToken(cookies[SESSION_COOKIE_NAME])) {
    return true;
  }
  // 2) Header auth for CLI bridge (lan-bridge.js) — never accept password in URL query string!
  const headerSecret = req.headers["x-kitchen-pin"] || req.headers["x-kitchen-password"] || "";
  if (headerSecret && safeEqual(headerSecret, CONFIG.kitchenPassword)) {
    return true;
  }
  return false;
}

function isPrinterAuthorized(req, urlObj) {
  if (!CONFIG.printerApiKey) return true;
  const queryKey = urlObj.searchParams.get("key") || "";
  const headerKey = req.headers["x-printer-key"] || "";
  const authHeader = req.headers["authorization"] || "";
  let bearerOrBasicMatch = false;
  if (authHeader.startsWith("Bearer ")) {
    bearerOrBasicMatch = safeEqual(authHeader.slice(7).trim(), CONFIG.printerApiKey);
  } else if (authHeader.startsWith("Basic ")) {
    const decoded = Buffer.from(authHeader.slice(6).trim(), "base64").toString("utf8");
    const pass = decoded.includes(":") ? decoded.split(":").slice(1).join(":") : decoded;
    bearerOrBasicMatch = safeEqual(pass, CONFIG.printerApiKey);
  }
  return (
    safeEqual(queryKey, CONFIG.printerApiKey) ||
    safeEqual(headerKey, CONFIG.printerApiKey) ||
    bearerOrBasicMatch
  );
}

function serveStaticFile(res, reqPath) {
  let targetPath = reqPath;
  if (targetPath === "/" || targetPath === "") targetPath = "/index.html";
  if (targetPath === "/kitchen" || targetPath === "/kitchen/") targetPath = "/kitchen.html";

  const safeRel = path.normalize(targetPath).replace(/^(\.\.[/\\])+/, "");
  const fullPath = path.join(PUBLIC_DIR, safeRel);
  if (!fullPath.startsWith(PUBLIC_DIR)) {
    sendText(res, 403, "Forbidden");
    return;
  }

  fs.stat(fullPath, (err, stat) => {
    if (err || !stat.isFile()) {
      sendText(res, 404, "Not Found");
      return;
    }
    const ext = path.extname(fullPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";
    const headers = {
      "Content-Type": contentType,
      "Cache-Control": ext === ".html" ? "no-cache" : "public, max-age=300",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin"
    };
    if (targetPath === "/kitchen.html") {
      headers["X-Robots-Tag"] = "noindex, nofollow, noarchive";
      headers["X-Frame-Options"] = "DENY";
    }
    res.writeHead(200, headers);
    fs.createReadStream(fullPath).pipe(res);
  });
}

// ─────────────────────────────────────────────
// 3. Order Message Builder (Always German for Kitchen)
// ─────────────────────────────────────────────
function formatEurDE(num) {
  return Number(num || 0).toFixed(2).replace(".", ",") + " €";
}

function buildOrderWhatsAppText({
  orderNumber,
  items,
  subtotal,
  deliveryFee = 0,
  total,
  orderType = "Abholung",
  deliveryTown = "",
  deliveryAddress = "",
  customerName,
  customerPhone,
  note
}) {
  const isDelivery = orderType === "Lieferung";
  let msg = `*${CONFIG.restaurantName} Bestellung*\n`;
  msg += `Bestell-Nr: #${orderNumber}\n`;
  msg += `-------------------\n`;
  for (const item of items) {
    const qty = Number(item.quantity) || 1;
    const lineTotal = Number(item.lineTotal || item.price * qty || 0);
    msg += `${qty}x ${item.name} - ${formatEurDE(lineTotal)}\n`;
  }
  msg += `-------------------\n`;
  if (isDelivery && deliveryFee > 0) {
    if (subtotal > 0) msg += `Zwischensumme: ${formatEurDE(subtotal)}\n`;
    msg += `Fahrtkosten${deliveryTown ? ` (${deliveryTown})` : ""}: ${formatEurDE(deliveryFee)}\n`;
  }
  msg += `*GESAMT: ${formatEurDE(total)}*\n`;
  msg += `Art: ${isDelivery ? "Lieferung" : "Abholung"}\n`;
  if (isDelivery) {
    if (deliveryTown) msg += `Ort: ${deliveryTown}\n`;
    if (deliveryAddress) msg += `Adresse: ${deliveryAddress.replace(/\r?\n+/g, ", ")}\n`;
  }
  msg += `Kunde: ${customerName}\n`;
  msg += `Telefon: ${customerPhone}\n`;
  if (note) {
    msg += `\nAnmerkung: ${note}`;
  }
  return msg;
}

// ─────────────────────────────────────────────
// 4. Shared Inbound WhatsApp Processor
// ─────────────────────────────────────────────
async function processInboundWhatsAppMessages(messages, { simulated = false } = {}) {
  const results = [];
  for (const msg of messages) {
    if (msg.wamid && store.hasProcessedWamid(msg.wamid)) {
      store.addLog("info", `Mukerrer WhatsApp mesaji atlandi (${msg.wamid})`);
      results.push({ wamid: msg.wamid, action: "duplicate_skipped" });
      continue;
    }
    if (msg.wamid) store.markWamidProcessed(msg.wamid);

    const parsed = parseOrderFromWhatsApp(msg.text, {
      printFilterMode: store.state.settings.printFilterMode
    });

    if (!parsed.shouldPrint) {
      store.addLog("info", `Siparis olmayan mesaj yazdirilmadi (${msg.from || "bilinmeyen"})`, {
        preview: msg.text.slice(0, 80)
      });
      results.push({ wamid: msg.wamid, action: "filtered_non_order" });
      continue;
    }

    const { order, job } = store.confirmOrCreateWhatsAppOrder({
      parsed,
      senderPhone: msg.from,
      senderName: msg.senderName,
      wamid: msg.wamid,
      rawText: msg.text,
      simulated
    });

    // Direct LAN TCP (Port 9100) printing when running locally with LAN_PRINTER_IP configured
    let lanPrint = null;
    if (CONFIG.lanPrinterIp) {
      try {
        const escPosBuf = buildEscPosBuffer(order, {
          restaurantName: CONFIG.restaurantName,
          copies: store.state.settings.printCopies,
          paperWidth: store.state.settings.paperWidth,
          buzzer: store.state.settings.printerBuzzer
        });
        await sendToLanPrinter({
          host: CONFIG.lanPrinterIp,
          port: CONFIG.lanPrinterPort,
          buffer: escPosBuf
        });
        store.markOrderPrintedViaPhone(order.id, `LAN ${CONFIG.lanPrinterIp}:${CONFIG.lanPrinterPort}`);
        lanPrint = { printed: true, host: CONFIG.lanPrinterIp };
      } catch (err) {
        store.addLog("error", `LAN yazici hatasi (${CONFIG.lanPrinterIp}): ${err.message}`);
        lanPrint = { printed: false, error: err.message };
      }
    }

    // Optional Meta Cloud API confirmation reply
    let autoReply = null;
    if (!simulated && CONFIG.autoReplyEnabled && msg.from) {
      const replyText =
        `Vielen Dank! Ihre Bestellung #${order.orderNumber} (${order.orderType}) ` +
        `ist bei ${CONFIG.restaurantName} eingegangen und wurde an die Kueche weitergeleitet.`;
      autoReply = await sendAutoReply(msg.from, replyText, {
        accessToken: CONFIG.whatsappAccessToken,
        phoneNumberId: CONFIG.whatsappPhoneNumberId
      }).catch((err) => ({ sent: false, error: err.message }));
    }

    results.push({
      wamid: msg.wamid,
      action: "queued_for_print",
      orderNumber: order.orderNumber,
      jobToken: job.token,
      lanPrint,
      autoReply
    });
  }
  return results;
}

// ─────────────────────────────────────────────
// 5. Main Request Router
// ─────────────────────────────────────────────
const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const pathname = urlObj.pathname;
  const method = req.method.toUpperCase();

  try {
    // ── Health Check (Render.com) ──
    if (method === "GET" && pathname === "/api/health") {
      const snap = store.getSnapshot();
      return sendJson(res, 200, {
        ok: true,
        service: "mcistanbul-ordering-kitchen-print",
        uptimeSeconds: Math.round(process.uptime()),
        metaWebhookConfigured: Boolean(CONFIG.whatsappAppSecret),
        printersOnline: snap.printers.filter((p) => p.online).length,
        queuedJobs: snap.stats.queuedJobs
      });
    }

    // ── Public Frontend Config ──
    if (method === "GET" && pathname === "/api/config") {
      return sendJson(res, 200, {
        restaurantName: CONFIG.restaurantName,
        whatsappNumber: CONFIG.whatsappNumber,
        phone: CONFIG.restaurantPhone,
        email: CONFIG.restaurantEmail,
        allowOrdersAnytime: CONFIG.allowOrdersAnytime,
        recaptchaSiteKey: CONFIG.recaptchaSiteKey,
        deliveryMode: "both"
      });
    }

    // ── Website Checkout Draft (does NOT print until WhatsApp webhook confirms!) ──
    if (method === "POST" && pathname === "/api/orders/draft") {
      const { json } = await readJsonBody(req);
      if (!json || !Array.isArray(json.items) || json.items.length === 0) {
        return sendJson(res, 400, { error: "Warenkorb ist leer." });
      }
      const customerName = String(json.name || "").trim().slice(0, 120);
      const customerPhone = String(json.phone || "").trim().slice(0, 40);
      const note = String(json.note || "").trim().slice(0, 400);
      const isDelivery = String(json.orderType || "abholung").toLowerCase() === "lieferung";

      if (!customerName || !customerPhone) {
        return sendJson(res, 400, { error: "Name und Telefon sind erforderlich." });
      }

      const items = json.items.slice(0, 50).map((it) => {
        const qty = Math.max(1, Math.min(20, parseInt(it.quantity, 10) || 1));
        const unitPrice = Math.max(0, Number(it.price) || 0);
        return {
          id: it.id,
          name: String(it.name || "").trim().slice(0, 160),
          quantity: qty,
          unitPrice,
          lineTotal: Number((unitPrice * qty).toFixed(2))
        };
      });
      const subtotal = Number(items.reduce((sum, i) => sum + i.lineTotal, 0).toFixed(2));

      let orderType = "Abholung";
      let deliveryTown = "";
      let deliveryAddress = "";
      let deliveryFee = 0;

      if (isDelivery) {
        orderType = "Lieferung";
        const rawTown = String(json.deliveryTown || "").trim();
        deliveryAddress = String(json.deliveryAddress || "").trim().slice(0, 240);
        const zoneInfo = resolveDeliveryTown(rawTown);
        if (!zoneInfo) {
          return sendJson(res, 400, { error: "Bitte wählen Sie ein gültiges Liefergebiet aus." });
        }
        if (!deliveryAddress) {
          return sendJson(res, 400, { error: "Bitte geben Sie Ihre Straße und Hausnummer ein." });
        }
        if (subtotal + 1e-6 < zoneInfo.minOrder) {
          return sendJson(res, 400, {
            error: `Mindestbestellwert für ${zoneInfo.town}: ${formatEurDE(zoneInfo.minOrder)} (aktuell ${formatEurDE(subtotal)}).`
          });
        }
        deliveryTown = zoneInfo.town;
        deliveryFee = zoneInfo.fee;
      }

      const total = Number((subtotal + deliveryFee).toFixed(2));

      const draft = store.createWebDraft({
        items,
        subtotal,
        deliveryFee,
        total,
        orderType,
        deliveryTown,
        deliveryAddress,
        customerName,
        customerPhone,
        note,
        rawMessage: ""
      });

      const message = buildOrderWhatsAppText({
        orderNumber: draft.orderNumber,
        items,
        subtotal,
        deliveryFee,
        total,
        orderType,
        deliveryTown,
        deliveryAddress,
        customerName,
        customerPhone,
        note
      });
      draft.rawMessage = message;

      const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
      return sendJson(res, 201, {
        ok: true,
        orderId: draft.id,
        orderNumber: draft.orderNumber,
        message,
        waUrl
      });
    }

    // ── Meta WhatsApp Cloud API Webhook Verification (GET) ──
    if (method === "GET" && pathname === "/api/webhook/whatsapp") {
      const mode = urlObj.searchParams.get("hub.mode");
      const token = urlObj.searchParams.get("hub.verify_token");
      const challenge = urlObj.searchParams.get("hub.challenge") || "";
      if (mode === "subscribe" && safeEqual(token, CONFIG.whatsappVerifyToken)) {
        store.addLog("success", "Meta WhatsApp Webhook dogrulamasi basarili!");
        return sendText(res, 200, challenge);
      }
      store.addLog("error", "Meta WhatsApp Webhook dogrulama reddedildi (token hatali)");
      return sendText(res, 403, "Verification failed");
    }

    // ── Meta WhatsApp Cloud API Webhook Receiver (POST, Coexistence-ready) ──
    if (method === "POST" && pathname === "/api/webhook/whatsapp") {
      const { raw, json } = await readJsonBody(req);
      const sig = req.headers["x-hub-signature-256"] || "";
      const verification = verifyMetaSignature(raw, sig, CONFIG.whatsappAppSecret);
      if (!verification.valid) {
        store.addLog("error", `Meta Webhook imza dogrulamasi basarisiz: ${verification.reason}`);
        return sendJson(res, 401, { error: verification.reason });
      }
      if (!json) return sendJson(res, 400, { error: "Invalid JSON payload" });

      const { messages, ignoredEchoes } = extractInboundMessages(json);
      if (ignoredEchoes > 0) {
        store.addLog("info", `Coexistence echo yoksayildi (${ignoredEchoes} personel mesaji)`);
      }

      const processed = await processInboundWhatsAppMessages(messages, { simulated: false });
      return sendJson(res, 200, { ok: true, ignoredEchoes, processed });
    }

    // ============================================================
    // STAR CLOUDPRNT PROTOCOL ENDPOINTS (/api/cloudprnt)
    // Compatible with Star mC-Print3 (MCP31L/LB) & Star TSP143IV
    // ============================================================
    if (pathname === "/api/cloudprnt") {
      if (!isPrinterAuthorized(req, urlObj)) {
        return sendJson(res, 401, { error: "Unauthorized printer key" });
      }

      // 1) POST: Printer heartbeat/poll asking if a job is ready
      if (method === "POST") {
        const { json } = await readJsonBody(req);
        const mac = json?.printerMAC || req.headers["x-star-mac"] || "STAR-PRINTER";
        const statusCode = json?.statusCode || "200 OK";
        const statusText = json?.status || "Online";

        store.recordPrinterPoll({
          mac,
          statusCode,
          statusText,
          clientType: json?.clientType || "Star CloudPRNT",
          clientVersion: json?.clientVersion || ""
        });

        const nextJob = store.getNextPendingJob();
        if (!nextJob) {
          return sendJson(res, 200, { jobReady: false });
        }

        return sendJson(res, 200, {
          jobReady: true,
          jobToken: nextJob.token,
          deleteMethod: "DELETE",
          mediaTypes: [
            "application/vnd.star.starprnt",
            "application/vnd.star.line",
            "text/plain",
            "text/vnd.star.markup"
          ]
        });
      }

      // 2) GET: Printer downloads the formatted receipt payload
      if (method === "GET") {
        const token = urlObj.searchParams.get("token") || req.headers["x-star-token"] || "";
        const reqType = (urlObj.searchParams.get("type") || "application/vnd.star.starprnt").toLowerCase();
        const mac = urlObj.searchParams.get("mac") || req.headers["x-star-mac"] || "";

        const job = token ? store.getJobByToken(token) : store.getNextPendingJob();
        if (!job) {
          return sendText(res, 404, "No pending print job");
        }
        const order = store.getOrderById(job.orderId);
        if (!order) {
          return sendText(res, 404, "Order not found");
        }

        store.markJobFetching(job.token, mac);
        const meta = {
          restaurantName: CONFIG.restaurantName,
          copies: job.copies || store.state.settings.printCopies,
          buzzer: store.state.settings.printerBuzzer
        };

        if (reqType.includes("vnd.star.starprnt") || reqType.includes("vnd.star.line")) {
          const buf = buildStarPRNTBuffer(order, meta);
          res.writeHead(200, {
            "Content-Type": reqType,
            "Content-Length": buf.length,
            "Cache-Control": "no-store"
          });
          return res.end(buf);
        }

        if (reqType.includes("octet-stream") || reqType.includes("escpos")) {
          const buf = buildEscPosBuffer(order, meta);
          res.writeHead(200, {
            "Content-Type": "application/octet-stream",
            "Content-Length": buf.length,
            "Cache-Control": "no-store"
          });
          return res.end(buf);
        }

        if (reqType.includes("vnd.star.markup")) {
          const markup = buildStarMarkup(order, meta);
          return sendText(res, 200, markup, "text/vnd.star.markup; charset=utf-8");
        }

        const plain = buildPlainTextReceipt(order, meta);
        return sendText(res, 200, plain, "text/plain; charset=utf-8");
      }

      // 3) DELETE: Printer confirms print result (200 OK or paper-out error)
      if (method === "DELETE") {
        const token = urlObj.searchParams.get("token") || req.headers["x-star-token"] || "";
        const code = urlObj.searchParams.get("code") || "200 OK";
        const mac = urlObj.searchParams.get("mac") || req.headers["x-star-mac"] || "";
        const job = store.completeJob(token, { code, printerMac: mac });
        if (!job) {
          return sendJson(res, 404, { error: "Job not found" });
        }
        return sendJson(res, 200, { ok: true, status: job.status });
      }
    }

    // ============================================================
    // KITCHEN CONSOLE & TEST SIMULATOR API (/api/kitchen/*)
    // Owner-only: rate-limited password login + HttpOnly signed cookie
    // ============================================================
    if (pathname === "/api/kitchen/login" && method === "POST") {
      const ip = getClientIp(req);
      const rl = getRateLimitStatus(ip);
      if (rl.blocked) {
        return sendJson(res, 429, {
          error: `Cok fazla hatali deneme. Lutfen ${Math.ceil(rl.remainingSec / 60)} dakika sonra tekrar deneyin.`
        });
      }
      if (!isKitchenPasswordConfigured()) {
        return sendJson(res, 503, {
          error: "KITCHEN_PIN / KITCHEN_PASSWORD Render ortam degiskenlerinde guclu bir sifre olarak tanimlanmalidir."
        });
      }
      const { json } = await readJsonBody(req);
      const candidate = String(json?.password || json?.pin || "").trim();
      if (!candidate || !safeEqual(candidate, CONFIG.kitchenPassword)) {
        recordFailedLogin(ip);
        return sendJson(res, 401, { error: "Hatali yonetici sifresi." });
      }
      clearFailedLogin(ip);
      const token = createKitchenSessionToken();
      store.addLog("info", `Yonetici /kitchen oturumu acildi (${ip})`);
      return sendJson(res, 200, { ok: true }, {
        "Set-Cookie": buildSessionCookieHeader(req, token, false)
      });
    }

    if (pathname === "/api/kitchen/logout" && method === "POST") {
      return sendJson(res, 200, { ok: true }, {
        "Set-Cookie": buildSessionCookieHeader(req, "", true)
      });
    }

    if (pathname.startsWith("/api/kitchen/")) {
      const ip = getClientIp(req);
      const rl = getRateLimitStatus(ip);
      if (rl.blocked) {
        return sendJson(res, 429, { error: "Gecici olarak engellendi." });
      }
      if (!isKitchenAuthorized(req)) {
        if (req.headers["x-kitchen-pin"] || req.headers["x-kitchen-password"]) {
          recordFailedLogin(ip);
        }
        return sendJson(res, 401, { error: "Yetkisiz erisim." });
      }

      if (method === "GET" && pathname === "/api/kitchen/bridge.js") {
        const bridgePath = path.join(__dirname, "lan-bridge.js");
        const script = fs.readFileSync(bridgePath, "utf8");
        return sendText(res, 200, script, "application/javascript; charset=utf-8");
      }

      // Android Termux Notification Bridge -> confirms real WhatsApp orders without Meta Business API
      if (method === "POST" && pathname === "/api/kitchen/android-whatsapp") {
        const { json } = await readJsonBody(req);
        const text = String(json?.text || "").trim();
        const senderName = String(json?.senderName || "WhatsApp Kunde").trim().slice(0, 120);
        if (!text) return sendJson(res, 400, { error: "Mesaj metni bos." });

        const parsed = parseOrderFromWhatsApp(text, {
          printFilterMode: store.state.settings.printFilterMode
        });
        if (!parsed.shouldPrint) {
          return sendJson(res, 200, { ok: true, action: "filtered", reason: parsed.reason });
        }

        // If Android grouped multiple unread orders in one notification, confirm EVERY unconfirmed #MC-XXXX
        const allOrderNums = [...new Set([...text.matchAll(/#?(MC-\d+)/gi)].map((m) => m[1].toUpperCase()))];
        const targetOrderNums = allOrderNums.length > 0 ? allOrderNums : [null];
        const queuedReceipts = [];

        for (const orderNum of targetOrderNums) {
          const itemParsed = orderNum ? { ...parsed, orderNumber: orderNum } : parsed;
          const dedupHash = crypto
            .createHash("sha256")
            .update(`${senderName}|${text.slice(0, 240)}`)
            .digest("hex")
            .slice(0, 16);
          const wamid = itemParsed.orderNumber
            ? `android:order:${itemParsed.orderNumber.toUpperCase()}`
            : `android:msg:${dedupHash}`;

          if (store.hasProcessedWamid(wamid)) continue;

          if (itemParsed.orderNumber) {
            const existing = store.findDraftByOrderNumber(itemParsed.orderNumber);
            if (existing && (existing.status === "confirmed_whatsapp" || existing.status === "printed")) {
              store.markWamidProcessed(wamid);
              continue;
            }
          }

          store.markWamidProcessed(wamid);
          const { order, job } = store.confirmOrCreateWhatsAppOrder({
            parsed: itemParsed,
            senderPhone: "",
            senderName,
            wamid,
            rawText: text,
            trustDraftOverPartialText: true,
            sourceOverride: "whatsapp_android"
          });
          store.addLog("success", `Android WhatsApp bildirimiyle siparis onaylandi: #${order.orderNumber}`, {
            senderName
          });

          const escPosBuf = buildEscPosBuffer(order, {
            restaurantName: CONFIG.restaurantName,
            copies: store.state.settings.printCopies,
            paperWidth: store.state.settings.paperWidth,
            buzzer: store.state.settings.printerBuzzer
          });

          queuedReceipts.push({
            orderId: order.id,
            orderNumber: order.orderNumber,
            jobToken: job.token,
            escPosBase64: escPosBuf.toString("base64")
          });
        }

        if (queuedReceipts.length === 0) {
          return sendJson(res, 200, { ok: true, action: "duplicate_skipped" });
        }

        const primary = queuedReceipts[0];
        return sendJson(res, 200, {
          ok: true,
          action: "queued",
          orderId: primary.orderId,
          orderNumber: primary.orderNumber,
          jobToken: primary.jobToken,
          escPosBase64: primary.escPosBase64,
          receipts: queuedReceipts
        });
      }

      if (method === "GET" && pathname === "/api/kitchen/state") {
        const snapshot = store.getSnapshot();
        const host = req.headers.host || `localhost:${CONFIG.port}`;
        const proto = req.headers["x-forwarded-proto"] || (CONFIG.nodeEnv === "production" ? "https" : "http");
        const keyParam = CONFIG.printerApiKey ? `?key=${encodeURIComponent(CONFIG.printerApiKey)}` : "";
        return sendJson(res, 200, {
          ...snapshot,
          endpoints: {
            cloudPrntUrl: `${proto}://${host}/api/cloudprnt${keyParam}`,
            whatsappWebhookUrl: `${proto}://${host}/api/webhook/whatsapp`,
            verifyTokenConfigured: Boolean(CONFIG.whatsappVerifyToken),
            appSecretConfigured: Boolean(CONFIG.whatsappAppSecret),
            lanPrinterIp: CONFIG.lanPrinterIp || null,
            lanPrinterPort: CONFIG.lanPrinterPort
          }
        });
      }

      if (method === "GET" && pathname === "/api/kitchen/events") {
        res.writeHead(200, {
          "Content-Type": "text/event-stream; charset=utf-8",
          "Cache-Control": "no-cache, no-transform",
          Connection: "keep-alive",
          "X-Accel-Buffering": "no"
        });
        res.write(`event: state\ndata: ${JSON.stringify(store.getSnapshot())}\n\n`);
        store.addSseClient(res);

        const heartbeat = setInterval(() => {
          try {
            res.write(`: heartbeat ${Date.now()}\n\n`);
          } catch {
            clearInterval(heartbeat);
          }
        }, 25000);

        req.on("close", () => {
          clearInterval(heartbeat);
          store.removeSseClient(res);
        });
        return;
      }

      if (method === "GET" && pathname.startsWith("/api/kitchen/receipt/")) {
        const orderId = pathname.slice("/api/kitchen/receipt/".length);
        const order = store.getOrderById(orderId);
        if (!order) return sendJson(res, 404, { error: "Siparis bulunamadi" });
        const meta = {
          restaurantName: CONFIG.restaurantName,
          copies: store.state.settings.printCopies,
          paperWidth: store.state.settings.paperWidth,
          buzzer: store.state.settings.printerBuzzer
        };
        const escPosBuf = buildEscPosBuffer(order, meta);
        return sendJson(res, 200, {
          order,
          paperWidth: meta.paperWidth,
          plainText: buildPlainTextReceipt(order, meta),
          starMarkup: buildStarMarkup(order, meta),
          starPrntBytes: buildStarPRNTBuffer(order, meta).length,
          escPosBytes: escPosBuf.length,
          escPosBase64: escPosBuf.toString("base64")
        });
      }

      if (method === "POST" && pathname.startsWith("/api/kitchen/mark-printed/")) {
        const orderId = pathname.slice("/api/kitchen/mark-printed/".length);
        const { json } = await readJsonBody(req);
        const order = store.markOrderPrintedViaPhone(orderId, json?.channel || "Android RawBT");
        if (!order) return sendJson(res, 404, { error: "Siparis bulunamadi" });
        return sendJson(res, 200, { ok: true, order });
      }

      if (method === "POST" && pathname.startsWith("/api/kitchen/print-lan/")) {
        const orderId = pathname.slice("/api/kitchen/print-lan/".length);
        const order = store.getOrderById(orderId);
        if (!order) return sendJson(res, 404, { error: "Siparis bulunamadi" });
        if (!CONFIG.lanPrinterIp) {
          return sendJson(res, 400, { error: "LAN_PRINTER_IP tanimli degil (.env icinde ayarlayin)" });
        }
        try {
          const escPosBuf = buildEscPosBuffer(order, {
            restaurantName: CONFIG.restaurantName,
            copies: store.state.settings.printCopies,
            paperWidth: store.state.settings.paperWidth,
            buzzer: store.state.settings.printerBuzzer
          });
          await sendToLanPrinter({
            host: CONFIG.lanPrinterIp,
            port: CONFIG.lanPrinterPort,
            buffer: escPosBuf
          });
          store.markOrderPrintedViaPhone(order.id, `LAN ${CONFIG.lanPrinterIp}:${CONFIG.lanPrinterPort}`);
          return sendJson(res, 200, { ok: true, host: CONFIG.lanPrinterIp, bytes: escPosBuf.length });
        } catch (err) {
          store.addLog("error", `LAN yazici hatasi (${CONFIG.lanPrinterIp}): ${err.message}`);
          return sendJson(res, 502, { error: err.message });
        }
      }

      if (method === "POST" && pathname.startsWith("/api/kitchen/reprint/")) {
        const orderId = pathname.slice("/api/kitchen/reprint/".length);
        const order = store.getOrderById(orderId);
        if (!order) return sendJson(res, 404, { error: "Siparis bulunamadi" });
        const job = store.enqueuePrintJob(order, {
          reason: "manual_reprint",
          copies: store.state.settings.printCopies
        });
        return sendJson(res, 200, { ok: true, job });
      }

      if (method === "POST" && pathname === "/api/kitchen/settings") {
        const { json } = await readJsonBody(req);
        if (!json) return sendJson(res, 400, { error: "Invalid JSON" });
        if (typeof json.lanPrinterIp === "string") {
          const ipVal = json.lanPrinterIp.trim();
          if (!ipVal || /^\d{1,3}(\.\d{1,3}){3}$/.test(ipVal)) {
            CONFIG.lanPrinterIp = ipVal;
            store.addLog("info", ipVal ? `LAN yazici IP guncellendi: ${ipVal}` : "LAN yazici IP kapatildi");
          }
        }
        const updated = store.updateSettings(json);
        return sendJson(res, 200, {
          ok: true,
          settings: updated,
          lanPrinterIp: CONFIG.lanPrinterIp || null
        });
      }

      // Simulate real Meta WhatsApp Cloud API inbound webhook for testing!
      if (method === "POST" && pathname === "/api/kitchen/simulate-whatsapp") {
        const { json } = await readJsonBody(req);
        let text = String(json?.text || "").trim();
        let senderPhone = String(json?.from || "4917612345678").trim();
        let senderName = String(json?.senderName || "Test Kunde").trim();

        if (!text && json?.draftOrderId) {
          const draft = store.getOrderById(json.draftOrderId);
          if (!draft) return sendJson(res, 404, { error: "Taslak siparis bulunamadi" });
          text = draft.rawMessage || buildOrderWhatsAppText(draft);
          senderPhone = draft.customerPhone || senderPhone;
          senderName = draft.customerName || senderName;
        }

        if (!text) {
          const sampleNo = store.nextOrderNumber();
          text = buildOrderWhatsAppText({
            orderNumber: sampleNo,
            items: [
              { name: "1. Großes Drehspieß Sandwich", quantity: 2, lineTotal: 14.0 },
              { name: "9. Pizza Istanbul (30 cm)", quantity: 1, lineTotal: 11.5 },
              { name: "23. Ayran (0,25l)", quantity: 2, lineTotal: 4.0 }
            ],
            total: 29.5,
            customerName: "Ahmet Yilmaz",
            customerPhone: "+49 176 55443322",
            note: "1x ohne Zwiebeln, scharf mit Knoblauchsauce"
          });
        }

        // Build authentic Meta Cloud API payload shape so the exact same extractor runs
        const mockMetaPayload = {
          object: "whatsapp_business_account",
          entry: [
            {
              id: "SIMULATED_WABA",
              changes: [
                {
                  field: "messages",
                  value: {
                    messaging_product: "whatsapp",
                    contacts: [{ profile: { name: senderName }, wa_id: senderPhone }],
                    messages: [
                      {
                        from: senderPhone,
                        id: `wamid.sim.${Date.now()}.${crypto.randomBytes(3).toString("hex")}`,
                        timestamp: String(Math.floor(Date.now() / 1000)),
                        type: "text",
                        text: { body: text }
                      }
                    ]
                  }
                }
              ]
            }
          ]
        };

        const { messages } = extractInboundMessages(mockMetaPayload);
        const processed = await processInboundWhatsAppMessages(messages, { simulated: true });
        return sendJson(res, 200, { ok: true, simulated: true, processed });
      }

      // Simulate a Star CloudPRNT hardware printer polling -> downloading -> acknowledging
      if (method === "POST" && pathname === "/api/kitchen/simulate-printer-poll") {
        const mac = "00:11:62:AA:BB:CC";
        store.recordPrinterPoll({
          mac,
          statusCode: "200 OK",
          statusText: "Simulator Online (Paper OK)",
          clientType: "Star mC-Print3 Simulator",
          clientVersion: "1.0"
        });

        const nextJob = store.getNextPendingJob();
        if (!nextJob) {
          return sendJson(res, 200, { ok: true, jobReady: false, message: "Kuyrukta bekleyen fis yok." });
        }

        const order = store.getOrderById(nextJob.orderId);
        store.markJobFetching(nextJob.token, mac);
        const starBuf = buildStarPRNTBuffer(order, {
          restaurantName: CONFIG.restaurantName,
          copies: nextJob.copies,
          buzzer: store.state.settings.printerBuzzer
        });
        const plainText = buildPlainTextReceipt(order, {
          restaurantName: CONFIG.restaurantName
        });
        store.completeJob(nextJob.token, { code: "200 OK", printerMac: mac });

        return sendJson(res, 200, {
          ok: true,
          jobReady: true,
          orderNumber: order.orderNumber,
          starPrntBytes: starBuf.length,
          plainText
        });
      }
    }

    // ── Static Website Files ──
    if (method === "GET" || method === "HEAD") {
      return serveStaticFile(res, pathname);
    }

    return sendJson(res, 404, { error: "Not found" });
  } catch (err) {
    console.error("[server] Unhandled error:", err);
    return sendJson(res, 500, { error: "Internal server error" });
  }
});

server.listen(CONFIG.port, "0.0.0.0", () => {
  console.log(`\n=========================================================`);
  console.log(`  ${CONFIG.restaurantName} — Ordering & Kitchen Print Server`);
  console.log(`  Website:        http://localhost:${CONFIG.port}`);
  console.log(`  Kitchen Admin:  http://localhost:${CONFIG.port}/kitchen (Protected)`);
  console.log(`  WhatsApp Hook:  http://localhost:${CONFIG.port}/api/webhook/whatsapp`);
  console.log(`  Star CloudPRNT: http://localhost:${CONFIG.port}/api/cloudprnt`);
  if (CONFIG.lanPrinterIp) {
    console.log(`  Direct LAN ESC: ${CONFIG.lanPrinterIp}:${CONFIG.lanPrinterPort} (Auto-Print ON)`);
  }
  console.log(`=========================================================\n`);
});
