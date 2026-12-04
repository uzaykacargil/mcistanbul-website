"use strict";

// ============================================================
// 80mm & 58mm Thermal Kitchen Receipt Generator
// Supports:
//  - Standard ESC/POS binary (80mm 48-col & 58mm 32-col, CP858)
//  - StarPRNT / Star Line Mode binary (Star mC-Print3, TSP143IV)
//  - Star Document Markup (text/vnd.star.markup)
//  - Clean Plain Text preview (text/plain)
// ============================================================

// Map Turkish characters not in CP858 to clean ASCII; preserve German umlauts + Euro in CP858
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

function sanitizeLine(text) {
  return String(text || "")
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, "")
    .replace(/[ĞğŞşİı–—’“”]/g, (ch) => TURKISH_FALLBACK[ch] || ch)
    .replace(/\r\n/g, "\n")
    .trim();
}

// Preserves intentional newlines (\n) and leading/trailing spaces for alignment!
function encodeCP858(str) {
  const clean = String(str || "")
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, "")
    .replace(/[ĞğŞşİı–—’“”]/g, (ch) => TURKISH_FALLBACK[ch] || ch)
    .replace(/\r\n/g, "\n");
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

function getCols(meta = {}) {
  const normal = Number(meta.paperWidth) === 58 ? 32 : 48;
  const wide = Math.floor(normal / 2); // 24 cols on 80mm, 16 cols on 58mm (2x width & height!)
  return { normal, wide };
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

function wrapText(text, width) {
  const words = sanitizeLine(text).split(/\s+/).filter(Boolean);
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

function padRow(left, right, width) {
  const l = sanitizeLine(left);
  const r = sanitizeLine(right);
  const gap = Math.max(1, width - l.length - r.length);
  return l + " ".repeat(gap) + r;
}

function centerText(text, width) {
  const s = sanitizeLine(text);
  if (s.length >= width) return s;
  const leftPad = Math.floor((width - s.length) / 2);
  return " ".repeat(leftPad) + s;
}

function buildPlainTextReceipt(order, meta = {}) {
  const { normal: width } = getCols(meta);
  const restaurant = meta.restaurantName || "MC Istanbul";
  const hr = "=".repeat(width);
  const dash = "-".repeat(width);
  const lines = [];

  const isDelivery = /liefer/i.test(order.orderType || "") || Boolean(order.deliveryAddress);

  lines.push(hr);
  lines.push(centerText(restaurant, width));
  lines.push(centerText("KÜCHENBON / MUTFAK FISI", width));
  lines.push(hr);
  lines.push(centerText(`#${order.orderNumber}  —  ${(order.orderType || "ABHOLUNG").toUpperCase()}`, width));
  lines.push(dash);
  lines.push(padRow("Zeit:", formatBerlinTimestamp(order.confirmedAt || order.createdAt), width));
  lines.push(padRow("Quelle:", order.source === "whatsapp_simulated" ? "WhatsApp (TEST)" : "WhatsApp", width));
  if (order.customerName) {
    lines.push(`Kunde:   ${sanitizeLine(order.customerName)}`);
  }
  if (order.customerPhone || order.whatsappFrom) {
    lines.push(`Telefon: ${sanitizeLine(order.customerPhone || order.whatsappFrom)}`);
  }
  if (isDelivery && (order.deliveryAddress || order.deliveryTown)) {
    lines.push(dash);
    lines.push("LIEFERADRESSE:");
    if (order.deliveryAddress) {
      for (const wLine of wrapText(order.deliveryAddress, width)) lines.push(wLine);
    }
    if (order.deliveryTown) {
      lines.push(`Ort: ${sanitizeLine(order.deliveryTown)}`);
    }
  }
  lines.push(hr);

  if (order.items && order.items.length > 0) {
    for (const item of order.items) {
      const qty = item.quantity || 1;
      const name = sanitizeLine(item.name || "");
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
      lines.push("");
    }
    lines.push(dash);
    if (order.deliveryFee > 0) {
      if (order.subtotal > 0) {
        lines.push(padRow("Zwischensumme:", formatEur(order.subtotal), width));
      }
      const feeLabel = order.deliveryTown
        ? `Fahrtkosten (${sanitizeLine(order.deliveryTown)}):`
        : "Fahrtkosten:";
      lines.push(padRow(feeLabel, formatEur(order.deliveryFee), width));
    }
    if (order.total > 0) {
      lines.push(padRow("GESAMT:", formatEur(order.total), width));
    }
  } else {
    lines.push("WHATSAPP NACHRICHT:");
    for (const rawLine of String(order.rawMessage || "").split("\n")) {
      for (const wrapped of wrapText(rawLine, width)) {
        lines.push(wrapped);
      }
    }
  }

  if (order.note) {
    lines.push(hr);
    lines.push("*** ANMERKUNG / NOT ***");
    for (const wLine of wrapText(order.note, width)) {
      lines.push(wLine);
    }
  }

  lines.push(hr);
  lines.push(centerText(isDelivery ? "LIEFERUNG - GUTE FAHRT" : "ABHOLUNG - GUTEN APPETIT", width));
  lines.push("\n");
  return lines.join("\n");
}

function buildStarMarkup(order, meta = {}) {
  const restaurant = sanitizeLine(meta.restaurantName || "MC Istanbul");
  const lines = [];
  lines.push("[align: centre]");
  lines.push("[magnify: width 2; height 2][bold: on]");
  lines.push(restaurant);
  lines.push("[magnify: width 1; height 1][bold: off]");
  lines.push("KÜCHENBON / WHATSAPP");
  lines.push("------------------------------------------------");
  lines.push("[magnify: width 2; height 2][bold: on]");
  lines.push(`#${sanitizeLine(order.orderNumber)}`);
  lines.push((order.orderType || "ABHOLUNG").toUpperCase());
  lines.push("[magnify: width 1; height 1][bold: off]");
  lines.push("------------------------------------------------");
  lines.push("[align: left]");
  lines.push(`Zeit:    ${formatBerlinTimestamp(order.confirmedAt || order.createdAt)}`);
  if (order.customerName) lines.push(`Kunde:   ${sanitizeLine(order.customerName)}`);
  if (order.customerPhone || order.whatsappFrom) {
    lines.push(`Telefon: ${sanitizeLine(order.customerPhone || order.whatsappFrom)}`);
  }
  if ((/liefer/i.test(order.orderType || "") || order.deliveryAddress) && (order.deliveryAddress || order.deliveryTown)) {
    lines.push("------------------------------------------------");
    lines.push("[bold: on]LIEFERADRESSE:[bold: off]");
    lines.push("[magnify: width 2; height 2][bold: on]");
    if (order.deliveryAddress) lines.push(sanitizeLine(order.deliveryAddress));
    if (order.deliveryTown) lines.push(`Ort: ${sanitizeLine(order.deliveryTown)}`);
    lines.push("[magnify: width 1; height 1][bold: off]");
  }
  lines.push("================================================");

  if (order.items && order.items.length > 0) {
    for (const item of order.items) {
      const qty = item.quantity || 1;
      const name = sanitizeLine(item.name || "");
      lines.push("[magnify: width 2; height 2][bold: on]");
      lines.push(`${qty}x ${name}`);
      lines.push("[magnify: width 1; height 1][bold: off]");
      if (item.lineTotal) {
        lines.push(`[align: right]${formatEur(item.lineTotal)}[align: left]`);
      }
      lines.push("");
    }
    lines.push("------------------------------------------------");
    if (order.deliveryFee > 0) {
      if (order.subtotal > 0) lines.push(`Zwischensumme: ${formatEur(order.subtotal)}`);
      lines.push(`Fahrtkosten${order.deliveryTown ? ` (${sanitizeLine(order.deliveryTown)})` : ""}: ${formatEur(order.deliveryFee)}`);
    }
    if (order.total > 0) {
      lines.push("[magnify: width 2; height 2][bold: on]");
      lines.push(`GESAMT: ${formatEur(order.total)}`);
      lines.push("[magnify: width 1; height 1][bold: off]");
    }
  } else {
    lines.push("[bold: on]WHATSAPP NACHRICHT:[bold: off]");
    lines.push(sanitizeLine(order.rawMessage || ""));
  }

  if (order.note) {
    lines.push("================================================");
    lines.push("[magnify: width 2; height 2][bold: on]");
    lines.push(`NOT: ${sanitizeLine(order.note)}`);
    lines.push("[magnify: width 1; height 1][bold: off]");
  }

  lines.push("================================================");
  lines.push("[cut: feed; partial]");
  return lines.join("\n");
}

// StarPRNT / Star Line Mode binary stream (for Star mC-Print3 & TSP143IV CloudPRNT)
function buildStarPRNTBuffer(order, meta = {}) {
  const { normal, wide } = getCols(meta);
  const copies = Math.max(1, Math.min(3, Number(meta.copies) || 1));
  const buzzer = meta.buzzer !== false;
  const restaurant = meta.restaurantName || "MC Istanbul";
  const hr = "=".repeat(normal);
  const dash = "-".repeat(normal);
  const chunks = [];

  const push = (...bufs) => chunks.push(...bufs);
  const cmd = (...bytes) => Buffer.from(bytes);
  const line = (str = "") => encodeCP858(str + "\n");

  const INIT = cmd(0x1B, 0x40);
  const CP858 = cmd(0x1B, 0x1D, 0x74, 0x04);
  const ALIGN_LEFT = cmd(0x1B, 0x1D, 0x61, 0x00);
  const ALIGN_CENTER = cmd(0x1B, 0x1D, 0x61, 0x01);
  const BOLD_ON = cmd(0x1B, 0x45);
  const BOLD_OFF = cmd(0x1B, 0x46);
  const SIZE_NORMAL = cmd(0x1B, 0x69, 0x00, 0x00);
  const SIZE_2X = cmd(0x1B, 0x69, 0x01, 0x01); // Proportional 2x width & 2x height!
  const PARTIAL_CUT = cmd(0x1B, 0x64, 0x03);
  const BEEP = cmd(0x07);

  for (let copy = 0; copy < copies; copy++) {
    push(INIT, CP858);

    push(ALIGN_CENTER, BOLD_ON, SIZE_2X, line(sanitizeLine(restaurant)));
    push(SIZE_NORMAL, line("KÜCHENBON - WHATSAPP"));
    push(BOLD_OFF, line(dash));

    push(BOLD_ON, SIZE_2X, line(`#${sanitizeLine(order.orderNumber)}`));
    push(line((order.orderType || "ABHOLUNG").toUpperCase()));
    push(SIZE_NORMAL, BOLD_OFF, line(dash));

    push(ALIGN_LEFT);
    push(line(padRow("Zeit:", formatBerlinTimestamp(order.confirmedAt || order.createdAt), normal)));
    if (order.customerName) push(BOLD_ON, line(`Kunde:   ${sanitizeLine(order.customerName)}`), BOLD_OFF);
    if (order.customerPhone || order.whatsappFrom) {
      push(line(`Telefon: ${sanitizeLine(order.customerPhone || order.whatsappFrom)}`));
    }
    const isDelivStar = /liefer/i.test(order.orderType || "") || Boolean(order.deliveryAddress);
    if (isDelivStar && (order.deliveryAddress || order.deliveryTown)) {
      push(line(dash));
      push(BOLD_ON, line("LIEFERADRESSE:"), SIZE_2X);
      if (order.deliveryAddress) {
        for (const wLine of wrapText(order.deliveryAddress, wide)) push(line(wLine));
      }
      if (order.deliveryTown) {
        for (const wLine of wrapText(`Ort: ${order.deliveryTown}`, wide)) push(line(wLine));
      }
      push(SIZE_NORMAL, BOLD_OFF);
    }
    push(line(hr));
    push(line(""));

    if (order.items && order.items.length > 0) {
      for (const item of order.items) {
        const qty = item.quantity || 1;
        const name = sanitizeLine(item.name || "");
        push(BOLD_ON, SIZE_2X);
        for (const wLine of wrapText(`${qty}x ${name}`, wide)) {
          push(line(wLine));
        }
        push(SIZE_NORMAL, BOLD_OFF);
        if (item.lineTotal) {
          push(line(padRow("", formatEur(item.lineTotal), normal)));
        }
        push(line(""));
      }
      push(line(dash));
      if (order.deliveryFee > 0) {
        if (order.subtotal > 0) {
          push(line(padRow("Zwischensumme:", formatEur(order.subtotal), normal)));
        }
        const feeLbl = order.deliveryTown ? `Fahrtkosten (${order.deliveryTown}):` : "Fahrtkosten:";
        push(BOLD_ON, line(padRow(feeLbl, formatEur(order.deliveryFee), normal)), BOLD_OFF);
      }
      if (order.total > 0) {
        push(BOLD_ON, SIZE_2X, line(padRow("GESAMT:", formatEur(order.total), wide)), SIZE_NORMAL, BOLD_OFF);
      }
    } else {
      push(BOLD_ON, line("WHATSAPP NACHRICHT:"), BOLD_OFF, SIZE_2X);
      for (const rawLine of String(order.rawMessage || "").split("\n")) {
        for (const wLine of wrapText(rawLine, wide)) push(line(wLine));
      }
      push(SIZE_NORMAL);
    }

    if (order.note) {
      push(line(hr));
      push(BOLD_ON, line("*** ANMERKUNG / NOT ***"));
      push(SIZE_2X);
      for (const wLine of wrapText(order.note, wide)) push(line(wLine));
      push(SIZE_NORMAL, BOLD_OFF);
    }

    push(line(hr));
    push(ALIGN_CENTER, line(copies > 1 ? `Kopie ${copy + 1}/${copies}` : isDelivStar ? "MC Istanbul - LIEFERUNG" : "MC Istanbul - ABHOLUNG"));
    push(line(""), line(""), line(""));
    if (buzzer && copy === 0) push(BEEP);
    push(PARTIAL_CUT);
  }

  return Buffer.concat(chunks);
}

// Standard ESC/POS binary stream (80mm 48-col & 58mm 32-col Ethernet/USB/Bluetooth printers)
// Uses proportional 2x2 characters (0x11) + clean line spacing + explicit newlines between every dish!
function buildEscPosBuffer(order, meta = {}) {
  const { normal, wide } = getCols(meta);
  const copies = Math.max(1, Math.min(3, Number(meta.copies) || 1));
  const restaurant = meta.restaurantName || "MC Istanbul";
  const hr = "=".repeat(normal);
  const dash = "-".repeat(normal);
  const chunks = [];

  const push = (...bufs) => chunks.push(...bufs);
  const cmd = (...bytes) => Buffer.from(bytes);
  const line = (str = "") => encodeCP858(str + "\n");

  const INIT = cmd(0x1B, 0x40);
  const FONT_A = cmd(0x1B, 0x4D, 0x00);       // Standard crisp Font A (12x24 dots)
  const LINE_SPACE = cmd(0x1B, 0x33, 0x3E);   // Comfortable vertical spacing (62 dots)
  const CP858 = cmd(0x1B, 0x74, 0x13);        // PC858 (German Ä Ö Ü ä ö ü ß + €)
  const ALIGN_LEFT = cmd(0x1B, 0x61, 0x00);
  const ALIGN_CENTER = cmd(0x1B, 0x61, 0x01);
  const BOLD_ON = cmd(0x1B, 0x45, 0x01);
  const BOLD_OFF = cmd(0x1B, 0x45, 0x00);
  const SIZE_NORMAL = cmd(0x1D, 0x21, 0x00);  // 1x width x 1x height (48 cols on 80mm)
  const SIZE_2X = cmd(0x1D, 0x21, 0x11);      // Proportional 2x width x 2x height (24 cols on 80mm)
  const CUT = cmd(0x1D, 0x56, 0x42, 0x03);    // Feed & partial cut
  const BUZZER = cmd(0x1B, 0x42, 0x04, 0x02); // ESC B -> 4 audible beeps
  const buzzer = meta.buzzer !== false;

  for (let copy = 0; copy < copies; copy++) {
    push(INIT, FONT_A, LINE_SPACE, CP858);

    // Header
    push(ALIGN_CENTER, BOLD_ON, SIZE_2X, line(sanitizeLine(restaurant)));
    push(SIZE_NORMAL, line("KÜCHENBON - WHATSAPP"));
    push(BOLD_OFF, line(dash));

    // Order Number & Abholung
    push(BOLD_ON, SIZE_2X, line(`#${sanitizeLine(order.orderNumber)}`));
    push(line((order.orderType || "ABHOLUNG").toUpperCase()));
    push(SIZE_NORMAL, BOLD_OFF, line(dash));

    // Customer & Timestamp (one clean line each)
    push(ALIGN_LEFT);
    push(line(padRow("Zeit:", formatBerlinTimestamp(order.confirmedAt || order.createdAt), normal)));
    if (order.customerName) {
      push(BOLD_ON, line(`Kunde:   ${sanitizeLine(order.customerName)}`), BOLD_OFF);
    }
    if (order.customerPhone || order.whatsappFrom) {
      push(line(`Telefon: ${sanitizeLine(order.customerPhone || order.whatsappFrom)}`));
    }
    const isDelivEsc = /liefer/i.test(order.orderType || "") || Boolean(order.deliveryAddress);
    if (isDelivEsc && (order.deliveryAddress || order.deliveryTown)) {
      push(line(dash));
      push(BOLD_ON, line("LIEFERADRESSE:"), SIZE_2X);
      if (order.deliveryAddress) {
        for (const wLine of wrapText(order.deliveryAddress, wide)) push(line(wLine));
      }
      if (order.deliveryTown) {
        for (const wLine of wrapText(`Ort: ${order.deliveryTown}`, wide)) push(line(wLine));
      }
      push(SIZE_NORMAL, BOLD_OFF);
    }
    push(line(hr));
    push(line(""));

    // Menu items — each item on its own clear block with proportional 2x2 bold letters!
    if (order.items && order.items.length > 0) {
      for (const item of order.items) {
        const qty = item.quantity || 1;
        const name = sanitizeLine(item.name || "");
        push(BOLD_ON, SIZE_2X);
        for (const wLine of wrapText(`${qty}x ${name}`, wide)) {
          push(line(wLine));
        }
        push(SIZE_NORMAL, BOLD_OFF);
        if (item.lineTotal) {
          push(line(padRow("", formatEur(item.lineTotal), normal)));
        }
        push(line("")); // Visual gap between dishes
      }
      push(line(dash));
      if (order.deliveryFee > 0) {
        if (order.subtotal > 0) {
          push(line(padRow("Zwischensumme:", formatEur(order.subtotal), normal)));
        }
        const feeLbl = order.deliveryTown ? `Fahrtkosten (${order.deliveryTown}):` : "Fahrtkosten:";
        push(BOLD_ON, line(padRow(feeLbl, formatEur(order.deliveryFee), normal)), BOLD_OFF);
      }
      if (order.total > 0) {
        push(BOLD_ON, SIZE_2X, line(padRow("GESAMT:", formatEur(order.total), wide)), SIZE_NORMAL, BOLD_OFF);
      }
    } else {
      push(BOLD_ON, line("WHATSAPP NACHRICHT:"), BOLD_OFF, line(""));
      push(SIZE_2X);
      for (const rawLine of String(order.rawMessage || "").split("\n")) {
        for (const wLine of wrapText(rawLine, wide)) push(line(wLine));
      }
      push(SIZE_NORMAL);
    }

    // Kitchen Note
    if (order.note) {
      push(line(hr));
      push(BOLD_ON, line("*** ANMERKUNG / NOT ***"));
      push(SIZE_2X);
      for (const wLine of wrapText(order.note, wide)) push(line(wLine));
      push(SIZE_NORMAL, BOLD_OFF);
    }

    push(line(hr));
    push(ALIGN_CENTER, line(copies > 1 ? `Kopie ${copy + 1}/${copies}` : isDelivEsc ? "MC Istanbul - LIEFERUNG" : "MC Istanbul - ABHOLUNG"));
    push(line(""), line(""), line(""), line(""));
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
