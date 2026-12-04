"use strict";

const crypto = require("node:crypto");

// ============================================================
// Meta WhatsApp Cloud API (Coexistence-Ready) Helpers
// - Timing-safe X-Hub-Signature-256 verification
// - Inbound message extraction (explicitly ignores smb_message_echoes)
// - Structured order parser (matches #MC-xxx & German order lines)
// - Optional Cloud API auto-reply sender
// ============================================================

function verifyMetaSignature(rawBodyBuffer, signatureHeader, appSecret) {
  if (!appSecret) {
    // Allow unsigned payloads ONLY when WHATSAPP_APP_SECRET is intentionally unset (sandbox/demo)
    return { valid: true, skipped: true };
  }
  if (!signatureHeader || !signatureHeader.startsWith("sha256=")) {
    return { valid: false, reason: "Missing X-Hub-Signature-256 header" };
  }
  const receivedHex = signatureHeader.slice("sha256=".length).trim();
  const expectedHex = crypto
    .createHmac("sha256", appSecret)
    .update(rawBodyBuffer)
    .digest("hex");

  const a = Buffer.from(receivedHex, "hex");
  const b = Buffer.from(expectedHex, "hex");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return { valid: false, reason: "HMAC signature mismatch" };
  }
  return { valid: true, skipped: false };
}

/**
 * Extracts customer-originated inbound text messages from a Meta WhatsApp Cloud API webhook payload.
 * In WhatsApp Business App Coexistence mode, staff messages sent from the mobile phone arrive under
 * `field === "smb_message_echoes"` — we intentionally ignore those so kitchen tickets never loop!
 */
function extractInboundMessages(payload) {
  const messages = [];
  let ignoredEchoes = 0;

  if (!payload || !Array.isArray(payload.entry)) {
    return { messages, ignoredEchoes };
  }

  for (const entry of payload.entry) {
    const changes = Array.isArray(entry.changes) ? entry.changes : [];
    for (const change of changes) {
      if (change.field === "smb_message_echoes") {
        const echoes = change.value?.message_echoes || [];
        ignoredEchoes += echoes.length || 1;
        continue;
      }

      if (change.field !== "messages") continue;
      const value = change.value || {};
      const contacts = Array.isArray(value.contacts) ? value.contacts : [];
      const contactByWaId = new Map();
      for (const c of contacts) {
        if (c.wa_id) contactByWaId.set(c.wa_id, c.profile?.name || "");
      }

      const incoming = Array.isArray(value.messages) ? value.messages : [];
      for (const msg of incoming) {
        // Ignore non-text statuses or system messages unless they carry text/button/interactive body
        let text = "";
        if (msg.type === "text" && msg.text?.body) {
          text = msg.text.body;
        } else if (msg.type === "button" && msg.button?.text) {
          text = msg.button.text;
        } else if (msg.type === "interactive") {
          text =
            msg.interactive?.button_reply?.title ||
            msg.interactive?.list_reply?.title ||
            "";
        }
        if (!text.trim()) continue;

        messages.push({
          wamid: msg.id || null,
          from: msg.from || "",
          senderName: contactByWaId.get(msg.from) || "",
          timestamp: msg.timestamp ? new Date(Number(msg.timestamp) * 1000).toISOString() : new Date().toISOString(),
          text: text.trim()
        });
      }
    }
  }

  return { messages, ignoredEchoes };
}

function parsePriceNumber(str) {
  if (!str) return 0;
  const cleaned = String(str).replace(/[^\d.,]/g, "").replace(",", ".");
  const num = parseFloat(cleaned);
  return Number.isFinite(num) ? num : 0;
}

/**
 * Parses a WhatsApp message formatted by the MC ISTANBUL website checkout,
 * or detects free-text orders when printFilterMode === "all".
 */
function parseOrderFromWhatsApp(text, { printFilterMode = "structured" } = {}) {
  const raw = String(text || "").trim();
  const lines = raw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

  // Detect structured website order markers
  const orderIdMatch = raw.match(/#?(MC-\d+)/i);
  const hasHeaderMarker = /MC\s*ISTANBUL|Bestellung|Siparis|Sipariş|GESAMT:/i.test(raw);
  const isStructuredOrder = Boolean(orderIdMatch || hasHeaderMarker);

  if (!isStructuredOrder && printFilterMode === "structured") {
    return {
      shouldPrint: false,
      reason: "Filtered non-order chat message (printFilterMode=structured)"
    };
  }

  const items = [];
  let subtotal = 0;
  let deliveryFee = 0;
  let total = 0;
  let customerName = "";
  let customerPhone = "";
  let orderType = "Abholung";
  let deliveryTown = "";
  let deliveryAddress = "";
  let noteLines = [];
  let inNoteSection = false;

  for (const line of lines) {
    const cleanLine = line.replace(/^\*+|\*+$/g, "").trim();

    if (/^-{3,}$/.test(cleanLine) || /^={3,}$/.test(cleanLine)) {
      inNoteSection = false;
      continue;
    }

    // Note label
    const noteMatch = cleanLine.match(/^(?:Anmerkung|Not|Note)\s*:\s*(.*)$/i);
    if (noteMatch) {
      inNoteSection = true;
      if (noteMatch[1].trim()) noteLines.push(noteMatch[1].trim());
      continue;
    }

    if (inNoteSection) {
      noteLines.push(cleanLine);
      continue;
    }

    // Subtotal line
    const subMatch = cleanLine.match(/^(?:Zwischensumme|Subtotal|Ara\s*Toplam)\s*:\s*([0-9.,]+\s*€?)/i);
    if (subMatch) {
      subtotal = parsePriceNumber(subMatch[1]);
      continue;
    }

    // Delivery fee line e.g. "Fahrtkosten (Brücken): 3,00 €"
    const feeMatch = cleanLine.match(/^(?:Fahrtkosten|Liefergebühr|Lieferkosten|Delivery\s*Fee)(?:\s*\(([^)]+)\))?\s*:\s*\+?([0-9.,]+\s*€?)/i);
    if (feeMatch) {
      if (feeMatch[1] && !deliveryTown) deliveryTown = feeMatch[1].trim();
      deliveryFee = parsePriceNumber(feeMatch[2]);
      continue;
    }

    // Total line
    const totalMatch = cleanLine.match(/^(?:GESAMT|TOTAL|TOPLAM)\s*:\s*([0-9.,]+\s*€?)/i);
    if (totalMatch) {
      total = parsePriceNumber(totalMatch[1]);
      continue;
    }

    // Order type
    const typeMatch = cleanLine.match(/^(?:Art|Typ|Type)\s*:\s*(.+)$/i);
    if (typeMatch) {
      const rawType = typeMatch[1].trim();
      orderType = /liefer/i.test(rawType) ? "Lieferung" : rawType;
      continue;
    }

    // Delivery town
    const townMatch = cleanLine.match(/^(?:Ort|Liefergebiet|Stadt|Bölge)\s*:\s*(.+)$/i);
    if (townMatch) {
      deliveryTown = townMatch[1].trim();
      continue;
    }

    // Delivery street address
    const addrMatch = cleanLine.match(/^(?:Adresse|Lieferadresse|Address|Adres)\s*:\s*(.+)$/i);
    if (addrMatch) {
      deliveryAddress = addrMatch[1].trim();
      continue;
    }

    // Customer name
    const nameMatch = cleanLine.match(/^(?:Kunde|Name|Müşteri|Musteri)\s*:\s*(.+)$/i);
    if (nameMatch) {
      customerName = nameMatch[1].trim();
      continue;
    }

    // Phone
    const phoneMatch = cleanLine.match(/^(?:Telefon|Tel|Phone)\s*:\s*(.+)$/i);
    if (phoneMatch) {
      customerPhone = phoneMatch[1].trim();
      continue;
    }

    // Line item e.g. "2x 1. Döner Kebab - 15,00 €" or "2x 1. Döner Kebab — 15,00"
    const itemMatch = cleanLine.match(/^(\d+)\s*x\s+(.+?)(?:\s+[-–—]\s+([0-9.,]+\s*€?))?$/i);
    if (itemMatch) {
      items.push({
        quantity: parseInt(itemMatch[1], 10) || 1,
        name: itemMatch[2].trim(),
        lineTotal: itemMatch[3] ? parsePriceNumber(itemMatch[3]) : 0
      });
    }
  }

  const itemsSum = Number(items.reduce((sum, i) => sum + (i.lineTotal || 0), 0).toFixed(2));
  if (!subtotal && itemsSum > 0) subtotal = itemsSum;
  if (!total && itemsSum > 0) {
    total = Number((itemsSum + (deliveryFee || 0)).toFixed(2));
  }

  return {
    shouldPrint: true,
    isFreeText: items.length === 0,
    orderNumber: orderIdMatch ? orderIdMatch[1].toUpperCase() : null,
    items,
    subtotal,
    deliveryFee,
    total,
    orderType,
    deliveryTown,
    deliveryAddress,
    customerName,
    customerPhone,
    note: noteLines.join(" ").trim()
  };
}

async function sendAutoReply(toPhone, text, { accessToken, phoneNumberId }) {
  if (!accessToken || !phoneNumberId || !toPhone) return { sent: false, reason: "Missing credentials" };
  const endpoint = `https://graph.facebook.com/v22.0/${encodeURIComponent(phoneNumberId)}/messages`;
  const resp = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${accessToken}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to: toPhone,
      type: "text",
      text: { body: text }
    })
  });
  const json = await resp.json().catch(() => ({}));
  return { sent: resp.ok, status: resp.status, response: json };
}

module.exports = {
  verifyMetaSignature,
  extractInboundMessages,
  parseOrderFromWhatsApp,
  sendAutoReply
};
