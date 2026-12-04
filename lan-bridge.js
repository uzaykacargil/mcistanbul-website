"use strict";

/**
 * MC Istanbul — Standalone Local LAN Printer & Android WhatsApp Bridge
 * --------------------------------------------------------------------
 * Runs on Android (Termux), Windows, macOS, Linux, or Raspberry Pi on the same Wi-Fi/LAN
 * as your 80mm Ethernet ESC/POS thermal printer (TCP Port 9100).
 *
 * Features:
 * 1) Live SSE connection to https://mcistanbulkebap.onrender.com -> auto-prints orders & reprints.
 * 2) On Android Termux with Termux:API installed, automatically watches incoming WhatsApp &
 *    WhatsApp Business notifications (no Meta/Facebook Business account needed!) and prints
 *    real WhatsApp orders immediately with buzzer + auto-cut!
 *
 * Usage:
 *   node bridge.js --pin 'YOUR_PASSWORD' --ip 192.168.0.137
 * Optional flags:
 *   --server https://mcistanbulkebap.onrender.com
 *   --port 9100
 *   --no-whatsapp   (disable Android Termux notification watcher)
 */

const net = require("node:net");
const { execFile } = require("node:child_process");

function parseArg(name, fallback) {
  const idx = process.argv.indexOf(`--${name}`);
  if (idx !== -1 && process.argv[idx + 1]) return process.argv[idx + 1];
  return fallback;
}

const SERVER_URL = parseArg("server", process.env.BRIDGE_SERVER_URL || "https://mcistanbulkebap.onrender.com").replace(/\/+$/, "");
const KITCHEN_PIN = parseArg("pin", process.env.KITCHEN_PASSWORD || process.env.KITCHEN_PIN || "");
const PRINTER_IP = parseArg("ip", process.env.LAN_PRINTER_IP || "192.168.0.137");
const PRINTER_PORT = Number(parseArg("port", process.env.LAN_PRINTER_PORT || "9100"));
const WATCH_WHATSAPP = !process.argv.includes("--no-whatsapp");
const WHATSAPP_PACKAGES = new Set(["com.whatsapp", "com.whatsapp.w4b"]);

if (!KITCHEN_PIN) {
  console.error("[bridge] Hata: --pin 'SIFRENIZ' parametresini verin.");
  process.exit(1);
}

function sendToLanPrinter({ host, port = 9100, buffer, timeoutMs = 5000 }) {
  return new Promise((resolve, reject) => {
    let settled = false;
    const done = (err, info) => {
      if (settled) return;
      settled = true;
      if (err) reject(err);
      else resolve(info);
    };
    const socket = net.createConnection({ host, port: Number(port) || 9100 });
    socket.setTimeout(timeoutMs);
    socket.on("connect", () => {
      if (!buffer || buffer.length === 0) {
        socket.end();
        return;
      }
      socket.write(buffer, (wErr) => {
        if (wErr) { socket.destroy(); return done(wErr); }
        socket.end();
      });
    });
    socket.on("close", (hadError) => {
      if (!hadError) done(null, { host, port, bytes: buffer ? buffer.length : 0 });
    });
    socket.on("timeout", () => { socket.destroy(); done(new Error(`Yazici zaman asimi (${host}:${port})`)); });
    socket.on("error", (err) => { socket.destroy(); done(err); });
  });
}

const handledJobTokens = new Set();

async function printEscPosAndMark(jobToken, orderId, orderNumber, escPosBase64) {
  const key = jobToken || orderId;
  if (!orderId || handledJobTokens.has(key)) return;
  handledJobTokens.add(key);
  try {
    const buf = Buffer.from(escPosBase64, "base64");
    await sendToLanPrinter({ host: PRINTER_IP, port: PRINTER_PORT, buffer: buf });
    console.log(`[bridge] YAZDIRILDI #${orderNumber || orderId} -> ${PRINTER_IP}:${PRINTER_PORT} (${buf.length} bytes)`);

    await fetch(`${SERVER_URL}/api/kitchen/mark-printed/${encodeURIComponent(orderId)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Kitchen-Pin": KITCHEN_PIN
      },
      body: JSON.stringify({ channel: `LAN Bridge (${PRINTER_IP})` })
    }).catch(() => {});
  } catch (err) {
    handledJobTokens.delete(key);
    console.error(`[bridge] Yazdirma hatasi #${orderNumber || orderId}:`, err.message);
  }
}

async function fetchAndPrintJob(jobToken, orderId, orderNumber) {
  const key = jobToken || orderId;
  if (!orderId || handledJobTokens.has(key)) return;
  handledJobTokens.add(key);
  try {
    const resp = await fetch(`${SERVER_URL}/api/kitchen/receipt/${encodeURIComponent(orderId)}`, {
      headers: { "X-Kitchen-Pin": KITCHEN_PIN }
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    if (!data.escPosBase64) throw new Error("Missing escPosBase64 payload");

    const buf = Buffer.from(data.escPosBase64, "base64");
    await sendToLanPrinter({ host: PRINTER_IP, port: PRINTER_PORT, buffer: buf });
    console.log(`[bridge] YAZDIRILDI #${orderNumber || orderId} -> ${PRINTER_IP}:${PRINTER_PORT} (${buf.length} bytes)`);

    await fetch(`${SERVER_URL}/api/kitchen/mark-printed/${encodeURIComponent(orderId)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Kitchen-Pin": KITCHEN_PIN
      },
      body: JSON.stringify({ channel: `LAN Bridge (${PRINTER_IP})` })
    }).catch(() => {});
  } catch (err) {
    handledJobTokens.delete(key);
    console.error(`[bridge] Yazdirma hatasi #${orderNumber || orderId}:`, err.message);
  }
}

async function checkPrinterReachable() {
  try {
    await sendToLanPrinter({ host: PRINTER_IP, port: PRINTER_PORT, buffer: Buffer.alloc(0), timeoutMs: 3000 });
    console.log(`[bridge] Yazici erisilebilir: ${PRINTER_IP}:${PRINTER_PORT} (OK)`);
  } catch (err) {
    console.warn(`[bridge] UYARI: Yaziciya su an ulasilamiyor (${PRINTER_IP}:${PRINTER_PORT}) -> ${err.message}`);
    console.warn(`[bridge] Telefonun yazici ile AYNI Wi-Fi aginda oldugundan emin olun.`);
  }
}

// ──────────────────────────────────────────────────────────────
// Android Termux:API WhatsApp Notification Watcher
// Reads WhatsApp & WhatsApp Business notifications locally on Android
// ──────────────────────────────────────────────────────────────
function listAndroidNotifications() {
  return new Promise((resolve, reject) => {
    execFile("termux-notification-list", [], { timeout: 4000, maxBuffer: 2 * 1024 * 1024 }, (err, stdout) => {
      if (err) return reject(err);
      try {
        const parsed = JSON.parse(stdout || "[]");
        resolve(Array.isArray(parsed) ? parsed : []);
      } catch (parseErr) {
        reject(parseErr);
      }
    });
  });
}

function extractNotificationText(n) {
  const candidates = [];
  if (typeof n.bigText === "string" && n.bigText.trim()) candidates.push(n.bigText.trim());
  if (typeof n.content === "string" && n.content.trim()) candidates.push(n.content.trim());
  if (typeof n.text === "string" && n.text.trim()) candidates.push(n.text.trim());
  if (Array.isArray(n.lines) && n.lines.length > 0) {
    const joined = n.lines.map((l) => String(l || "").trim()).filter(Boolean).join("\n");
    if (joined) candidates.push(joined);
  }
  if (candidates.length === 0) return "";
  // Prefer the longest representation so multi-line WhatsApp orders are never truncated
  return candidates.sort((a, b) => b.length - a.length)[0];
}

function isSummaryOrSystemNotif(text) {
  if (!text) return true;
  if (/^\d+\s+(new messages?|yeni mesaj|neue nachrichten?|unread)/i.test(text)) return true;
  if (/checking for new messages|yeni mesajlar kontrol|whatsapp web|arama|calling|ongoing call/i.test(text)) return true;
  return false;
}

async function startWhatsAppNotificationWatcher() {
  if (!WATCH_WHATSAPP) return;

  let initialList;
  try {
    initialList = await listAndroidNotifications();
  } catch (err) {
    if (err.code === "ENOENT") {
      console.log("[whatsapp] termux-api bulunamadi (sadece SSE modunda calisiyor).");
      console.log("[whatsapp] WhatsApp bildirimlerini dinlemek icin: pkg install -y termux-api");
    } else {
      console.warn(`[whatsapp] Bildirim erisimi baslatilamadi: ${err.message}`);
      console.warn("[whatsapp] Termux:API uygulamasina Android Ayarlar -> Bildirim Erisimi izni verin.");
    }
    return;
  }

  const seenNotifSignatures = new Set();
  for (const n of initialList) {
    if (WHATSAPP_PACKAGES.has(n.packageName)) {
      const text = extractNotificationText(n);
      seenNotifSignatures.add(`${n.packageName}|${n.title || ""}|${text}`);
    }
  }

  console.log("[whatsapp] WhatsApp Bildirim Dinleyici: AKTIF! (WhatsApp & WhatsApp Business)");
  console.log("[whatsapp] Mevcut eski bildirimler atlandi; yeni siparisler otomatik yazdirilacak.\n");

  let polling = false;
  setInterval(async () => {
    if (polling) return;
    polling = true;
    try {
      const list = await listAndroidNotifications();
      for (const n of list) {
        if (!WHATSAPP_PACKAGES.has(n.packageName)) continue;
        const senderName = String(n.title || "WhatsApp").trim();
        const text = extractNotificationText(n);
        if (isSummaryOrSystemNotif(text)) continue;

        const sig = `${n.packageName}|${senderName}|${text}`;
        if (seenNotifSignatures.has(sig)) continue;
        seenNotifSignatures.add(sig);

        // Trim memory set if huge
        if (seenNotifSignatures.size > 500) {
          const firstKey = seenNotifSignatures.values().next().value;
          seenNotifSignatures.delete(firstKey);
        }

        // Only forward likely orders or let server filter according to /kitchen setting
        console.log(`[whatsapp] Yeni bildirim (${senderName}): ${text.slice(0, 80).replace(/\n/g, " ")}`);

        try {
          const resp = await fetch(`${SERVER_URL}/api/kitchen/android-whatsapp`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "X-Kitchen-Pin": KITCHEN_PIN
            },
            body: JSON.stringify({
              senderName,
              text,
              notificationKey: n.key || ""
            })
          });
          if (!resp.ok) {
            console.warn(`[whatsapp] Sunucu hatasi: HTTP ${resp.status}`);
            continue;
          }
          const data = await resp.json();
          if (data.action === "queued") {
            const listToPrint = Array.isArray(data.receipts) && data.receipts.length > 0
              ? data.receipts
              : data.escPosBase64 && data.orderId
              ? [{ jobToken: data.jobToken, orderId: data.orderId, orderNumber: data.orderNumber, escPosBase64: data.escPosBase64 }]
              : [];
            for (const r of listToPrint) {
              if (r.escPosBase64 && r.orderId) {
                await printEscPosAndMark(r.jobToken, r.orderId, r.orderNumber, r.escPosBase64);
              }
            }
          } else if (data.action === "filtered") {
            console.log(`[whatsapp] Siparis olmayan sohbet mesaji atlandi (${senderName}).`);
          } else if (data.action === "duplicate_skipped" || data.action === "already_confirmed") {
            console.log(`[whatsapp] Mukerrer siparis atlandi.`);
          }
        } catch (err) {
          console.error(`[whatsapp] Sunucuya iletilemedi: ${err.message}`);
          seenNotifSignatures.delete(sig);
        }
      }
    } catch {
      // Transient Termux:API error; retry next tick
    } finally {
      polling = false;
    }
  }, 2000);
}

async function connectLoop() {
  const url = `${SERVER_URL}/api/kitchen/events`;
  console.log(`\n================================================`);
  console.log(`  MC Istanbul — Canli LAN & WhatsApp Koprusu`);
  console.log(`  Sunucu : ${SERVER_URL}`);
  console.log(`  Yazici : ${PRINTER_IP}:${PRINTER_PORT}`);
  console.log(`================================================\n`);

  await checkPrinterReachable();
  await startWhatsAppNotificationWatcher();

  while (true) {
    try {
      const resp = await fetch(url, {
        headers: {
          Accept: "text/event-stream",
          "X-Kitchen-Pin": KITCHEN_PIN
        }
      });
      if (!resp.ok || !resp.body) {
        throw new Error(`SSE HTTP ${resp.status}`);
      }
      console.log("[bridge] Sunucuya baglandi! Siparisler bekleniyor...");

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let currentEvent = "message";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        let newlineIdx;
        while ((newlineIdx = buffer.indexOf("\n")) !== -1) {
          const line = buffer.slice(0, newlineIdx).replace(/\r$/, "");
          buffer = buffer.slice(newlineIdx + 1);

          if (!line) {
            currentEvent = "message";
            continue;
          }
          if (line.startsWith(":")) continue;
          if (line.startsWith("event:")) {
            currentEvent = line.slice(6).trim();
          } else if (line.startsWith("data:")) {
            try {
              const payload = JSON.parse(line.slice(5).trim());
              if (currentEvent === "print_job" && payload?.job?.orderId) {
                fetchAndPrintJob(payload.job.token, payload.job.orderId, payload.job.orderNumber);
              } else if (currentEvent === "new_order" && payload?.order?.id) {
                fetchAndPrintJob(payload.job?.token || payload.order.id, payload.order.id, payload.order.orderNumber);
              } else if (currentEvent === "state" && Array.isArray(payload?.printJobs)) {
                const recentCutoff = Date.now() - 5 * 60 * 1000;
                const pending = payload.printJobs
                  .filter((j) => j.status === "queued" && new Date(j.createdAt).getTime() >= recentCutoff)
                  .reverse();
                for (const job of pending) {
                  fetchAndPrintJob(job.token, job.orderId, job.orderNumber);
                }
              }
            } catch {
              // Ignore malformed JSON chunk
            }
          }
        }
      }
    } catch (err) {
      console.warn(`[bridge] Baglanti koptu (${err.message}). 4 sn sonra yeniden baglaniliyor...`);
    }
    await new Promise((r) => setTimeout(r, 4000));
  }
}

connectLoop();
