"use strict";

/**
 * MC Istanbul — Lightweight Local LAN Printer Bridge (for Render.com -> Local Ethernet Printer)
 * -------------------------------------------------------------------------------------------
 * Optional alternative to Android RawBT: run on any Windows/Mac/Linux/Raspberry Pi on the
 * same Wi-Fi/LAN as your 80mm Ethernet thermal printer. It listens to your Render.com server
 * over SSE and sends incoming WhatsApp orders directly to TCP Port 9100!
 *
 * Usage:
 *   node lan-bridge.js --server https://mcistanbul.onrender.com --pin 1234 --ip 192.168.0.137
 */

const { sendToLanPrinter } = require("./lib/lan-printer");

function parseArg(name, fallback) {
  const idx = process.argv.indexOf(`--${name}`);
  if (idx !== -1 && process.argv[idx + 1]) return process.argv[idx + 1];
  return fallback;
}

const SERVER_URL = parseArg("server", process.env.BRIDGE_SERVER_URL || "https://mcistanbulkebap.de").replace(/\/+$/, "");
const KITCHEN_PIN = parseArg("pin", process.env.KITCHEN_PASSWORD || process.env.KITCHEN_PIN || "");
const PRINTER_IP = parseArg("ip", process.env.LAN_PRINTER_IP || "192.168.0.137");
const PRINTER_PORT = Number(parseArg("port", process.env.LAN_PRINTER_PORT || "9100"));

if (!KITCHEN_PIN) {
  console.error("[bridge] Error: Provide --pin <YOUR_KITCHEN_PASSWORD> or set KITCHEN_PASSWORD env var.");
  process.exit(1);
}

const printedOrderIds = new Set();

async function fetchAndPrintOrder(orderId, orderNumber) {
  if (!orderId || printedOrderIds.has(orderId)) return;
  printedOrderIds.add(orderId);
  try {
    const resp = await fetch(`${SERVER_URL}/api/kitchen/receipt/${encodeURIComponent(orderId)}`, {
      headers: { "X-Kitchen-Pin": KITCHEN_PIN }
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    if (!data.escPosBase64) throw new Error("Missing escPosBase64 payload");

    const buf = Buffer.from(data.escPosBase64, "base64");
    await sendToLanPrinter({ host: PRINTER_IP, port: PRINTER_PORT, buffer: buf });
    console.log(`[bridge] Printed #${orderNumber || orderId} -> ${PRINTER_IP}:${PRINTER_PORT} (${buf.length} bytes)`);

    await fetch(`${SERVER_URL}/api/kitchen/mark-printed/${encodeURIComponent(orderId)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Kitchen-Pin": KITCHEN_PIN
      },
      body: JSON.stringify({ channel: `LAN Bridge (${PRINTER_IP})` })
    }).catch(() => {});
  } catch (err) {
    printedOrderIds.delete(orderId);
    console.error(`[bridge] Print failed for #${orderNumber || orderId}:`, err.message);
  }
}

async function connectLoop() {
  const url = `${SERVER_URL}/api/kitchen/events`;
  console.log(`[bridge] Connecting to ${SERVER_URL} -> LAN Printer ${PRINTER_IP}:${PRINTER_PORT}`);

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
      console.log("[bridge] Connected! Waiting for WhatsApp orders...");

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
          } else if (line.startsWith("data:") && currentEvent === "new_order") {
            const payload = JSON.parse(line.slice(5).trim());
            if (payload?.order?.id) {
              fetchAndPrintOrder(payload.order.id, payload.order.orderNumber);
            }
          }
        }
      }
    } catch (err) {
      console.warn(`[bridge] Disconnected (${err.message}). Reconnecting in 4s...`);
    }
    await new Promise((r) => setTimeout(r, 4000));
  }
}

connectLoop();
