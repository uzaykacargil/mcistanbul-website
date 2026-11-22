"use strict";

// ============================================================
// 80mm Thermal Kitchen Receipt Generator
// Supports:
//  - StarPRNT / Star Line Mode binary (Star mC-Print3, TSP143IV)
//  - Standard ESC/POS binary (generic 80mm thermal printers)
//  - Star Document Markup (text/vnd.star.markup)
//  - Clean Plain Text (text/plain, 42-48 columns)
// ============================================================

const LINE_WIDTH = 42; // Safe width for 80mm thermal paper (42-48 chars)

// Map Turkish characters not in CP858 to clean ASCII, preserve German umlauts + Euro in CP858
const TURKISH_FALLBACK = {
  "Ğ": "G", "ğ": "g",
  "Ş": "S", "ş": "s",
  "İ": "I", "ı": "i",
  "–": "-", "—": "-", "’": "'", "“": "\"", "”": "\""
};

// CP858 byte mapping for Western European characters (Ä Ö Ü ä ö ü ß Ç ç €)
const CP858_MAP = {
  "Ç": 0x80, "ü": 0x81, "é": 0x82, "â": 0x83, "ä": 0x84, "à": 0x85,
  "ç": 0x87, "ê": 0x88, "ë": 0x89, "è": 0x8A, "ï": 0x8B, "î": 0x8C,
  "Ä": 0x8E, "É": 0x90, "ô": 0x93, "ö": 0x94, "ò": 0x95, "û": 0x96,
  "ù": 0x97, "Ö": 0x99, "Ü": 0x9A, "€": 0xD5, "ß": 0xE1
};

function sanitizeForThermal(text) {
  return String(text || "")
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, "") // strip emojis thermal printers can't print
    .replace(/[ĞğŞşİı–—’“”]/g, (ch) => TURKISH_FALLBACK[ch] || ch)
    .replace(/\r\n/g, "\n")
    .trim();
}

function encodeCP858(str) {
  const clean = sanitizeForThermal(str);
  const bytes = [];
  for (const ch of clean) {
    const code = ch.charCodeAt(0);
    if (code >= 0x20 && code <= 0x7E) {
      bytes.push(code);
    } else if (ch === "\n") {
      bytes.push(0x0A);
    } else if (CP858_MAP[ch] !== undefined) {
      bytes.push(CP858_MAP[ch]);
    } else {
      bytes.push(0x3F); // '?'
    }
  }
  return Buffer.from(bytes);
}

function formatEur(num) {
  return `${Number(num || 0).toFixed(2).replace(".", ",")} EUR`;
}

function formatBerlinTimestamp(iso) {
  const date = iso ? new Date(iso) : new Date();
  try {
    return new Intl.DateTimeFormat("de-DE", {
      timeZone: "Europe/Berlin",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }).format(date);
  } catch {
    return date.toISOString().slice(0, 16).replace("T", " ");
  }
}

function wrapText(text, width = LINE_WIDTH) {
  const words = sanitizeForThermal(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let current = "";
  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= width) {
      current += " " + word;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.length ? lines : [""];
}

function padRow(left, right, width = LINE_WIDTH) {
  const l = sanitizeForThermal(left);
  const r = sanitizeForThermal(right);
  const gap = Math.max(1, width - l.length - r.length);
  return l + " ".repeat(gap) + r;
}

function centerText(text, width = LINE_WIDTH) {
  const s = sanitizeForThermal(text);
  if (s.length >= width) return s;
  const leftPad = Math.floor((width - s.length) / 2);
  return " ".repeat(leftPad) + s;
}

function getLineWidth(meta = {}) {
  return Number(meta.paperWidth) === 58 ? 32 : 42;
}

function buildPlainTextReceipt(order, meta = {}) {
  const width = getLineWidth(meta);
  const restaurant = meta.restaurantName || "MC Istanbul";
  const hr = "=".repeat(width);
  const dash = "-".repeat(width);
  const lines = [];

  lines.push(hr);
  lines.push(centerText(restaurant, width));
  lines.push(centerText("KUECHENBON / MUTFAK FISI", width));
  lines.push(hr);
  lines.push(centerText(`***  #${order.orderNumber}  ***`, width));
  lines.push(centerText(`ART: ${(order.orderType || "ABHOLUNG").toUpperCase()}`, width));
  lines.push(dash);
  lines.push(padRow("Zeit:", formatBerlinTimestamp(order.confirmedAt || order.createdAt), width));
  lines.push(padRow("Quelle:", order.source === "whatsapp_simulated" ? "WhatsApp (TEST)" : "WhatsApp", width));
  if (order.customerName) {
    lines.push(`Kunde:   ${sanitizeForThermal(order.customerName)}`);
  }
  if (order.customerPhone || order.whatsappFrom) {
    lines.push(`Telefon: ${sanitizeForThermal(order.customerPhone || order.whatsappFrom)}`);
  }
  lines.push(hr);

  if (order.items && order.items.length > 0) {
    for (const item of order.items) {
      const qty = item.quantity || 1;
      const name = sanitizeForThermal(item.name || "");
      const priceStr = item.lineTotal ? formatEur(item.lineTotal) : "";
      const left = `${qty}x ${name}`;
      if (priceStr && left.length + priceStr.length + 1 <= width) {
        lines.push(padRow(left, priceStr, width));
      } else {
        for (const wLine of wrapText(left, width)) {
          lines.push(wLine);
        }
        if (priceStr) lines.push(padRow("", priceStr, width));
      }
    }
    lines.push(dash);
    if (order.total > 0) {
      lines.push(padRow("GESAMT:", formatEur(order.total), width));
    }
  } else {
    lines.push("NACHRICHT / SERBEST SIPARIS:");
    for (const rawLine of String(order.rawMessage || "").split("\n")) {
      for (const wrapped of wrapText(rawLine, width)) {
        lines.push(wrapped);
      }
    }
  }

  if (order.note) {
    lines.push(hr);
    lines.push("!!! ANMERKUNG / NOT !!!");
    for (const wLine of wrapText(order.note, width)) {
      lines.push(wLine);
    }
  }

  lines.push(hr);
  lines.push(centerText("ABHOLUNG - GUTEN APPETIT", width));
  lines.push("\n\n");
  return lines.join("\n");
}

function buildStarMarkup(order, meta = {}) {
  const restaurant = sanitizeForThermal(meta.restaurantName || "MC ISTANBUL");
  const lines = [];
  lines.push("[align: centre]");
  lines.push("[magnify: width 2; height 2][bold: on]");
  lines.push(restaurant);
  lines.push("[magnify: width 1; height 1][bold: off]");
  lines.push("KUECHENBON / WHATSAPP");
  lines.push("------------------------------------------");
  lines.push("[magnify: width 2; height 2][bold: on]");
  lines.push(`#${sanitizeForThermal(order.orderNumber)}`);
  lines.push((order.orderType || "ABHOLUNG").toUpperCase());
  lines.push("[magnify: width 1; height 1][bold: off]");
  lines.push("------------------------------------------");
  lines.push("[align: left]");
  lines.push(`Zeit:    ${formatBerlinTimestamp(order.confirmedAt || order.createdAt)}`);
  if (order.customerName) lines.push(`Kunde:   ${sanitizeForThermal(order.customerName)}`);
  if (order.customerPhone || order.whatsappFrom) {
    lines.push(`Telefon: ${sanitizeForThermal(order.customerPhone || order.whatsappFrom)}`);
  }
  lines.push("==========================================");

  if (order.items && order.items.length > 0) {
    for (const item of order.items) {
      const qty = item.quantity || 1;
      const name = sanitizeForThermal(item.name || "");
      lines.push("[magnify: width 1; height 2][bold: on]");
      lines.push(`${qty}x ${name}`);
      lines.push("[magnify: width 1; height 1][bold: off]");
      if (item.lineTotal) {
        lines.push(`[align: right]${formatEur(item.lineTotal)}[align: left]`);
      }
    }
    lines.push("------------------------------------------");
    if (order.total > 0) {
      lines.push("[magnify: width 2; height 1][bold: on]");
      lines.push(`GESAMT: ${formatEur(order.total)}`);
      lines.push("[magnify: width 1; height 1][bold: off]");
    }
  } else {
    lines.push("[bold: on]WHATSAPP NACHRICHT:[bold: off]");
    lines.push(sanitizeForThermal(order.rawMessage || ""));
  }

  if (order.note) {
    lines.push("==========================================");
    lines.push("[magnify: width 1; height 2][bold: on]");
    lines.push(`NOT: ${sanitizeForThermal(order.note)}`);
    lines.push("[magnify: width 1; height 1][bold: off]");
  }

  lines.push("==========================================");
  lines.push("[cut: feed; partial]");
  return lines.join("\n");
}

// Authentic StarPRNT / Star Line Mode binary stream (for Star mC-Print3 & TSP143IV CloudPRNT)
function buildStarPRNTBuffer(order, meta = {}) {
  const copies = Math.max(1, Math.min(3, Number(meta.copies) || 1));
  const buzzer = meta.buzzer !== false;
  const restaurant = meta.restaurantName || "MC ISTANBUL";
  const chunks = [];

  const push = (...bufs) => chunks.push(...bufs);
  const cmd = (...bytes) => Buffer.from(bytes);
  const text = (str) => encodeCP858(str + "\n");

  const INIT = cmd(0x1B, 0x40);
  const CP858 = cmd(0x1B, 0x1D, 0x74, 0x04); // Western Europe incl. Euro & German Umlauts
  const ALIGN_LEFT = cmd(0x1B, 0x1D, 0x61, 0x00);
  const ALIGN_CENTER = cmd(0x1B, 0x1D, 0x61, 0x01);
  const BOLD_ON = cmd(0x1B, 0x45);
  const BOLD_OFF = cmd(0x1B, 0x46);
  const SIZE_NORMAL = cmd(0x1B, 0x69, 0x00, 0x00);
  const SIZE_2H = cmd(0x1B, 0x69, 0x01, 0x00); // Double height, normal width (great for kitchen items!)
  const SIZE_2X = cmd(0x1B, 0x69, 0x01, 0x01); // Double height & width
  const PARTIAL_CUT = cmd(0x1B, 0x64, 0x03); // Feed to cutter + partial cut
  const BEEP = cmd(0x07); // Standard buzzer pulse if connected

  for (let copy = 0; copy < copies; copy++) {
    push(INIT, CP858);

    // Header
    push(ALIGN_CENTER, BOLD_ON, SIZE_2X, text(restaurant));
    push(SIZE_NORMAL, text("KUECHENBON — WHATSAPP"));
    push(BOLD_OFF, text("------------------------------------------"));

    // Big Order Number & Abholung badge
    push(BOLD_ON, SIZE_2X, text(`#${order.orderNumber}`));
    push(SIZE_2H, text(`>>> ${(order.orderType || "ABHOLUNG").toUpperCase()} <<<`));
    push(SIZE_NORMAL, BOLD_OFF, text("------------------------------------------"));

    // Metadata
    push(ALIGN_LEFT);
    push(text(padRow("Zeit:", formatBerlinTimestamp(order.confirmedAt || order.createdAt))));
    if (order.customerName) {
      push(BOLD_ON, text(`Kunde:   ${order.customerName}`), BOLD_OFF);
    }
    if (order.customerPhone || order.whatsappFrom) {
      push(text(`Telefon: ${order.customerPhone || order.whatsappFrom}`));
    }
    push(text("=========================================="));

    // Line items (large double-height bold for kitchen readability!)
    if (order.items && order.items.length > 0) {
      for (const item of order.items) {
        const qty = item.quantity || 1;
        const name = sanitizeForThermal(item.name || "");
        push(BOLD_ON, SIZE_2H);
        for (const wLine of wrapText(`${qty}x ${name}`, LINE_WIDTH)) {
          push(text(wLine));
        }
        push(SIZE_NORMAL, BOLD_OFF);
        if (item.lineTotal) {
          push(text(padRow("", formatEur(item.lineTotal))));
        }
      }
      push(text("------------------------------------------"));
      if (order.total > 0) {
        push(BOLD_ON, SIZE_2H, text(padRow("GESAMT:", formatEur(order.total))), SIZE_NORMAL, BOLD_OFF);
      }
    } else {
      push(BOLD_ON, text("WHATSAPP NACHRICHT:"), BOLD_OFF, SIZE_2H);
      for (const rawLine of String(order.rawMessage || "").split("\n")) {
        for (const wLine of wrapText(rawLine, LINE_WIDTH)) {
          push(text(wLine));
        }
      }
      push(SIZE_NORMAL);
    }

    // Special Kitchen Note
    if (order.note) {
      push(text("=========================================="));
      push(BOLD_ON, SIZE_2H, text("!!! ANMERKUNG / NOT !!!"));
      for (const wLine of wrapText(order.note, LINE_WIDTH)) {
        push(text(wLine));
      }
      push(SIZE_NORMAL, BOLD_OFF);
    }

    push(text("=========================================="));
    push(ALIGN_CENTER, text(copies > 1 ? `Kopie ${copy + 1}/${copies}` : "MC ISTANBUL — ABHOLUNG"));
    push(text(""));
    push(text(""));
    if (buzzer && copy === 0) {
      push(BEEP);
    }
    push(PARTIAL_CUT);
  }

  return Buffer.concat(chunks);
}

// Standard ESC/POS binary stream (supports both 80mm & 58mm cheap Bluetooth/USB/LAN printers!)
function buildEscPosBuffer(order, meta = {}) {
  const width = getLineWidth(meta);
  const copies = Math.max(1, Math.min(3, Number(meta.copies) || 1));
  const restaurant = meta.restaurantName || "MC Istanbul";
  const hr = "=".repeat(width);
  const dash = "-".repeat(width);
  const chunks = [];

  const push = (...bufs) => chunks.push(...bufs);
  const cmd = (...bytes) => Buffer.from(bytes);
  const text = (str) => encodeCP858(str + "\n");

  const INIT = cmd(0x1B, 0x40);
  const CP858 = cmd(0x1B, 0x74, 0x13); // ESC t 19 -> PC858 (Euro & German Umlauts)
  const ALIGN_LEFT = cmd(0x1B, 0x61, 0x00);
  const ALIGN_CENTER = cmd(0x1B, 0x61, 0x01);
  const BOLD_ON = cmd(0x1B, 0x45, 0x01);
  const BOLD_OFF = cmd(0x1B, 0x45, 0x00);
  const SIZE_NORMAL = cmd(0x1D, 0x21, 0x00);
  const SIZE_2H = cmd(0x1D, 0x21, 0x01);
  const SIZE_2X = cmd(0x1D, 0x21, 0x11);
  const CUT = cmd(0x1D, 0x56, 0x42, 0x03); // Feed & partial cut (harmlessly ignored on tear-bar 58mm printers)
  const BUZZER = cmd(0x1B, 0x42, 0x04, 0x02); // ESC B n t -> 4 audible beeps on Xprinter/Rongta/Netum/Munbyn ESC/POS printers
  const buzzer = meta.buzzer !== false;

  for (let copy = 0; copy < copies; copy++) {
    push(INIT, CP858);
    push(ALIGN_CENTER, BOLD_ON, width === 58 ? SIZE_2H : SIZE_2X, text(restaurant));
    push(SIZE_NORMAL, text("KUECHENBON - WHATSAPP"));
    push(BOLD_OFF, text(dash));
    push(BOLD_ON, SIZE_2X, text(`#${order.orderNumber}`));
    push(SIZE_2H, text(`>>> ${(order.orderType || "ABHOLUNG").toUpperCase()} <<<`));
    push(SIZE_NORMAL, BOLD_OFF, text(dash));

    push(ALIGN_LEFT);
    push(text(padRow("Zeit:", formatBerlinTimestamp(order.confirmedAt || order.createdAt), width)));
    if (order.customerName) push(BOLD_ON, text(`Kunde:   ${order.customerName}`), BOLD_OFF);
    if (order.customerPhone || order.whatsappFrom) {
      push(text(`Telefon: ${order.customerPhone || order.whatsappFrom}`));
    }
    push(text(hr));

    if (order.items && order.items.length > 0) {
      for (const item of order.items) {
        const qty = item.quantity || 1;
        push(BOLD_ON, SIZE_2H);
        for (const wLine of wrapText(`${qty}x ${item.name || ""}`, width)) {
          push(text(wLine));
        }
        push(SIZE_NORMAL, BOLD_OFF);
        if (item.lineTotal) push(text(padRow("", formatEur(item.lineTotal), width)));
      }
      push(text(dash));
      if (order.total > 0) {
        push(BOLD_ON, SIZE_2H, text(padRow("GESAMT:", formatEur(order.total), width)), SIZE_NORMAL, BOLD_OFF);
      }
    } else {
      push(BOLD_ON, text("WHATSAPP NACHRICHT:"), BOLD_OFF, SIZE_2H);
      for (const rawLine of String(order.rawMessage || "").split("\n")) {
        for (const wLine of wrapText(rawLine, width)) push(text(wLine));
      }
      push(SIZE_NORMAL);
    }

    if (order.note) {
      push(text(hr));
      push(BOLD_ON, SIZE_2H, text("!!! ANMERKUNG / NOT !!!"));
      for (const wLine of wrapText(order.note, width)) push(text(wLine));
      push(SIZE_NORMAL, BOLD_OFF);
    }

    push(text(hr));
    push(text("\n\n"));
    push(CUT);
    if (buzzer && copy === 0) {
      push(BUZZER);
    }
  }

  return Buffer.concat(chunks);
}

module.exports = {
  buildPlainTextReceipt,
  buildStarMarkup,
  buildStarPRNTBuffer,
  buildEscPosBuffer,
  formatBerlinTimestamp,
  formatEur
};
