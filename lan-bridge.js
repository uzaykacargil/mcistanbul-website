"use strict";

/**
 * MC Istanbul — Standalone Local LAN Printer Bridge (Zero Dependencies, Single File)
 * ----------------------------------------------------------------------------------
 * Runs on Android (Termux), Windows, macOS, Linux, or Raspberry Pi on the same Wi-Fi/LAN
 * as your 80mm Ethernet ESC/POS thermal printer (TCP Port 9100).
 * Connects to https://mcistanbulkebap.onrender.com (or mcistanbulkebap.de) over SSE and
 * prints confirmed WhatsApp orders & reprints immediately with buzzer + auto-cut!
 *
 * Usage:
 *   node bridge.js --server https://mcistanbulkebap.onrender.com --pin "YOUR_PASSWORD" --ip 192.168.0.137
 */

const net = require("node:net");

function parseArg(name, fallback) {
  const idx = process.argv.indexOf(`--${name}`);
  if (idx !== -1 && process.argv[idx + 1]) return process.argv[idx + 1];
  return fallback;
}

const SERVER_URL = parseArg("server", process.env.BRIDGE_SERVER_URL || "https://mcistanbulkebap.onrender.com").replace(/\/+$/, "");
const KITCHEN_PIN = parseArg("pin", process.env.KITCHEN_PASSWORD || process.env.KITCHEN_PIN || "");
const PRINTER_IP = parseArg("ip", process.env.LAN_PRINTER_IP || "192.168.0.137");
const PRINTER_PORT = Number(parseArg("port", process.env.LAN_PRINTER_PORT || "9100"));

if (!KITCHEN_PIN) {
  console.error("[bridge] Error: Provide --pin <KITCHEN_PASSWORD> or set KITCHEN_PASSWORD env var.");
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
    socket.on("timeout", () => { socket.destroy(); done(new Error(`Printer timeout (${host}:${port})`)); });
    socket.on("error", (err) => { socket.destroy(); done(err); });
  });
}

const handledJobTokens = new Set();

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

async function connectLoop() {
  const url = `${SERVER_URL}/api/kitchen/events`;
  console.log(`\n================================================`);
  console.log(`  MC Istanbul — Canli LAN Yazici Koprusu`);
  console.log(`  Sunucu : ${SERVER_URL}`);
  console.log(`  Yazici : ${PRINTER_IP}:${PRINTER_PORT}`);
  console.log(`================================================\n`);

  await checkPrinterReachable();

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
      console.log("[bridge] Sunucuya baglandi! WhatsApp siparisleri bekleniyor...");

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
