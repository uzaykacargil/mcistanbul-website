"use strict";

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const DATA_DIR = path.join(__dirname, "..", "data");
const STATE_FILE = path.join(DATA_DIR, "state.json");

const MAX_ORDERS = 200;
const MAX_JOBS = 200;
const MAX_PROCESSED_WAMIDS = 500;
const MAX_LOGS = 100;

function getBerlinDateKey(date = new Date()) {
  try {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Europe/Berlin",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).format(date);
  } catch {
    return date.toISOString().slice(0, 10);
  }
}

class KitchenStore {
  constructor(initialSettings = {}) {
    this.state = {
      dayKey: getBerlinDateKey(),
      dailySeq: 100,
      orders: [],
      printJobs: [],
      printers: {},
      processedWamids: [],
      logs: [],
      settings: {
        printFilterMode: initialSettings.printFilterMode || "structured",
        printCopies: Number(initialSettings.printCopies) || 1,
        paperWidth: Number(initialSettings.paperWidth) === 58 ? 58 : 80,
        printerBuzzer: initialSettings.printerBuzzer !== false,
        autoReplyEnabled: Boolean(initialSettings.autoReplyEnabled)
      }
    };
    this.sseClients = new Set();
    this._loadFromDisk();
  }

  _loadFromDisk() {
    try {
      if (!fs.existsSync(STATE_FILE)) return;
      const raw = fs.readFileSync(STATE_FILE, "utf8");
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        this.state = {
          ...this.state,
          ...parsed,
          settings: {
            ...this.state.settings,
            ...(parsed.settings || {})
          }
        };
      }
    } catch (err) {
      console.warn("[store] Could not load persisted state (starting fresh):", err.message);
    }
  }

  _saveToDisk() {
    try {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      fs.writeFileSync(STATE_FILE, JSON.stringify(this.state, null, 2), "utf8");
    } catch (err) {
      // On read-only / ephemeral filesystems, in-memory operation continues cleanly
      console.warn("[store] State persistence skipped:", err.message);
    }
  }

  addLog(level, message, details = null) {
    const entry = {
      id: crypto.randomBytes(4).toString("hex"),
      at: new Date().toISOString(),
      level,
      message,
      details
    };
    this.state.logs.unshift(entry);
    if (this.state.logs.length > MAX_LOGS) {
      this.state.logs.length = MAX_LOGS;
    }
    this.broadcast("log", entry);
    return entry;
  }

  nextOrderNumber() {
    const today = getBerlinDateKey();
    if (this.state.dayKey !== today) {
      this.state.dayKey = today;
      this.state.dailySeq = 100;
    }
    this.state.dailySeq += 1;
    return `MC-${this.state.dailySeq}`;
  }

  hasProcessedWamid(wamid) {
    if (!wamid) return false;
    return this.state.processedWamids.includes(wamid);
  }

  markWamidProcessed(wamid) {
    if (!wamid || this.hasProcessedWamid(wamid)) return;
    this.state.processedWamids.unshift(wamid);
    if (this.state.processedWamids.length > MAX_PROCESSED_WAMIDS) {
      this.state.processedWamids.length = MAX_PROCESSED_WAMIDS;
    }
    this._saveToDisk();
  }

  createWebDraft({
    items,
    subtotal,
    deliveryFee = 0,
    total,
    orderType = "Abholung",
    deliveryTown = "",
    deliveryAddress = "",
    customerName,
    customerPhone,
    note,
    rawMessage
  }) {
    const orderNumber = this.nextOrderNumber();
    const order = {
      id: crypto.randomUUID(),
      orderNumber,
      source: "website_draft",
      status: "awaiting_whatsapp",
      orderType: orderType === "Lieferung" ? "Lieferung" : "Abholung",
      items: Array.isArray(items) ? items : [],
      subtotal: Number(subtotal ?? total) || 0,
      deliveryFee: Number(deliveryFee) || 0,
      total: Number(total) || 0,
      deliveryTown: deliveryTown || "",
      deliveryAddress: deliveryAddress || "",
      customerName: customerName || "",
      customerPhone: customerPhone || "",
      whatsappFrom: "",
      note: note || "",
      rawMessage: rawMessage || "",
      createdAt: new Date().toISOString(),
      confirmedAt: null,
      printedAt: null
    };
    this.state.orders.unshift(order);
    if (this.state.orders.length > MAX_ORDERS) {
      this.state.orders.length = MAX_ORDERS;
    }
    this._saveToDisk();
    this.addLog("info", `Web siparis taslagi olusturuldu: #${orderNumber}`, {
      customerName: order.customerName,
      total: order.total
    });
    this.broadcast("state", this.getSnapshot());
    return order;
  }

  findDraftByOrderNumber(orderNumber) {
    if (!orderNumber) return null;
    const norm = String(orderNumber).replace(/^#/, "").trim().toUpperCase();
    return this.state.orders.find(
      (o) => o.orderNumber.toUpperCase() === norm
    ) || null;
  }

  confirmOrCreateWhatsAppOrder({
    parsed,
    senderPhone,
    senderName,
    wamid,
    rawText,
    simulated = false,
    trustDraftOverPartialText = false,
    sourceOverride = null
  }) {
    let order = parsed.orderNumber ? this.findDraftByOrderNumber(parsed.orderNumber) : null;

    if (order) {
      order.status = "confirmed_whatsapp";
      order.source = sourceOverride || (simulated ? "whatsapp_simulated" : "whatsapp_webhook");
      order.whatsappFrom = senderPhone || order.customerPhone;
      const incomingLooksComplete =
        !trustDraftOverPartialText ||
        (parsed.total > 0 && parsed.items && parsed.items.length >= (order.items?.length || 0));
      // Trust incoming WhatsApp edits when complete; preserve full web draft if Android notification truncated it
      if (incomingLooksComplete && parsed.items && parsed.items.length > 0) order.items = parsed.items;
      if (incomingLooksComplete && parsed.subtotal > 0) order.subtotal = parsed.subtotal;
      if (incomingLooksComplete && parsed.deliveryFee >= 0 && parsed.orderType) {
        if (parsed.deliveryFee > 0) order.deliveryFee = parsed.deliveryFee;
      }
      if (incomingLooksComplete && parsed.total > 0) order.total = parsed.total;
      if (incomingLooksComplete && parsed.orderType) order.orderType = parsed.orderType;
      if (parsed.deliveryTown) order.deliveryTown = parsed.deliveryTown;
      if (parsed.deliveryAddress) order.deliveryAddress = parsed.deliveryAddress;
      if (parsed.customerName) order.customerName = parsed.customerName;
      else if (!order.customerName && senderName) order.customerName = senderName;
      if (parsed.customerPhone) order.customerPhone = parsed.customerPhone;
      if (parsed.note) order.note = parsed.note;
      if (incomingLooksComplete && rawText) order.rawMessage = rawText;
      order.wamid = wamid || null;
      order.confirmedAt = new Date().toISOString();
    } else {
      const orderNumber = parsed.orderNumber || this.nextOrderNumber();
      order = {
        id: crypto.randomUUID(),
        orderNumber,
        source: sourceOverride || (simulated ? "whatsapp_simulated" : "whatsapp_webhook"),
        status: "confirmed_whatsapp",
        orderType: parsed.orderType || "Abholung",
        items: parsed.items || [],
        subtotal: parsed.subtotal || parsed.total || 0,
        deliveryFee: parsed.deliveryFee || 0,
        total: parsed.total || 0,
        deliveryTown: parsed.deliveryTown || "",
        deliveryAddress: parsed.deliveryAddress || "",
        customerName: parsed.customerName || senderName || "WhatsApp Kunde",
        customerPhone: parsed.customerPhone || senderPhone || "",
        whatsappFrom: senderPhone || "",
        note: parsed.note || "",
        rawMessage: rawText || "",
        isFreeText: Boolean(parsed.isFreeText),
        wamid: wamid || null,
        createdAt: new Date().toISOString(),
        confirmedAt: new Date().toISOString(),
        printedAt: null
      };
      this.state.orders.unshift(order);
      if (this.state.orders.length > MAX_ORDERS) {
        this.state.orders.length = MAX_ORDERS;
      }
    }

    const job = this.enqueuePrintJob(order, {
      reason: sourceOverride || (simulated ? "simulated_whatsapp" : "whatsapp_webhook"),
      copies: this.state.settings.printCopies
    });

    this._saveToDisk();
    this.broadcast("new_order", { order, job });
    this.broadcast("state", this.getSnapshot());
    return { order, job };
  }

  enqueuePrintJob(order, { reason = "whatsapp_webhook", copies = 1 } = {}) {
    const job = {
      token: `job_${Date.now()}_${crypto.randomBytes(4).toString("hex")}`,
      orderId: order.id,
      orderNumber: order.orderNumber,
      status: "queued", // queued | fetching | printed | failed
      reason,
      copies: Math.max(1, Math.min(3, Number(copies) || 1)),
      createdAt: new Date().toISOString(),
      fetchedAt: null,
      completedAt: null,
      printerMac: null,
      lastCode: null
    };
    this.state.printJobs.unshift(job);
    if (this.state.printJobs.length > MAX_JOBS) {
      this.state.printJobs.length = MAX_JOBS;
    }
    this._saveToDisk();
    this.addLog("print", `Mutfak fisi kuyruga alindi: #${order.orderNumber}`, {
      token: job.token,
      reason
    });
    this.broadcast("print_job", { job, order });
    this.broadcast("state", this.getSnapshot());
    return job;
  }

  getNextPendingJob() {
    // Oldest queued job first (FIFO)
    for (let i = this.state.printJobs.length - 1; i >= 0; i--) {
      const job = this.state.printJobs[i];
      if (job.status === "queued") {
        return job;
      }
      // If a printer fetched a job > 45s ago without DELETE acknowledgement, re-offer it
      if (
        job.status === "fetching" &&
        job.fetchedAt &&
        Date.now() - new Date(job.fetchedAt).getTime() > 45000
      ) {
        job.status = "queued";
        return job;
      }
    }
    return null;
  }

  getJobByToken(token) {
    return this.state.printJobs.find((j) => j.token === token) || null;
  }

  getOrderById(id) {
    return this.state.orders.find((o) => o.id === id) || null;
  }

  markJobFetching(token, printerMac) {
    const job = this.getJobByToken(token);
    if (!job) return null;
    job.status = "fetching";
    job.fetchedAt = new Date().toISOString();
    if (printerMac) job.printerMac = printerMac;
    this._saveToDisk();
    this.broadcast("state", this.getSnapshot());
    return job;
  }

  completeJob(token, { code = "200 OK", printerMac = null } = {}) {
    const job = this.getJobByToken(token);
    if (!job) return null;
    const isOk = !code || /^2\d\d/.test(String(code)) || String(code).toLowerCase() === "ok";
    job.status = isOk ? "printed" : "failed";
    job.lastCode = String(code || "200 OK");
    job.completedAt = new Date().toISOString();
    if (printerMac) job.printerMac = printerMac;

    const order = this.getOrderById(job.orderId);
    if (order && isOk) {
      order.status = "printed";
      order.printedAt = job.completedAt;
    }

    this._saveToDisk();
    this.addLog(
      isOk ? "success" : "error",
      isOk
        ? `Fis yazdirildi: #${job.orderNumber} (${printerMac || "yazici"})`
        : `Fis yazdirma hatasi: #${job.orderNumber} (${job.lastCode})`,
      { token, code }
    );
    this.broadcast("state", this.getSnapshot());
    return job;
  }

  markOrderPrintedViaPhone(orderId, channel = "Android RawBT") {
    const order = this.getOrderById(orderId);
    if (!order) return null;
    const now = new Date().toISOString();
    order.status = "printed";
    order.printedAt = now;
    for (const job of this.state.printJobs) {
      if (job.orderId === orderId && (job.status === "queued" || job.status === "fetching")) {
        job.status = "printed";
        job.completedAt = now;
        job.printerMac = channel;
        job.lastCode = "200 OK (Phone)";
      }
    }
    this._saveToDisk();
    this.addLog("success", `Fis yazdirildi: #${order.orderNumber} (${channel})`);
    this.broadcast("state", this.getSnapshot());
    return order;
  }

  recordPrinterPoll({ mac, statusCode, statusText, clientType, clientVersion }) {
    const key = (mac || "unknown-printer").toUpperCase();
    const prev = this.state.printers[key];
    this.state.printers[key] = {
      mac: key,
      statusCode: statusCode || "200 OK",
      statusText: statusText || "Online",
      clientType: clientType || "Star CloudPRNT",
      clientVersion: clientVersion || "",
      lastSeenAt: new Date().toISOString(),
      pollCount: (prev?.pollCount || 0) + 1
    };
    if (!prev) {
      this.addLog("success", `Yeni mutfak yazicisi baglandi: ${key}`, { clientType });
      this._saveToDisk();
      this.broadcast("state", this.getSnapshot());
    } else if (this.state.printers[key].pollCount % 10 === 0) {
      this.broadcast("printer_ping", this.state.printers[key]);
    }
    return this.state.printers[key];
  }

  updateSettings(patch) {
    if (patch.printFilterMode === "structured" || patch.printFilterMode === "all") {
      this.state.settings.printFilterMode = patch.printFilterMode;
    }
    if (patch.printCopies !== undefined) {
      const c = Number(patch.printCopies);
      if (c >= 1 && c <= 3) this.state.settings.printCopies = c;
    }
    if (patch.paperWidth !== undefined) {
      const w = Number(patch.paperWidth);
      if (w === 58 || w === 80) this.state.settings.paperWidth = w;
    }
    if (patch.printerBuzzer !== undefined) {
      this.state.settings.printerBuzzer = Boolean(patch.printerBuzzer);
    }
    this._saveToDisk();
    this.addLog("info", "Mutfak yazici ayarlari guncellendi", this.state.settings);
    this.broadcast("state", this.getSnapshot());
    return this.state.settings;
  }

  getSnapshot() {
    const now = Date.now();
    const printers = Object.values(this.state.printers).map((p) => ({
      ...p,
      online: now - new Date(p.lastSeenAt).getTime() < 30000
    }));
    return {
      dayKey: this.state.dayKey,
      settings: this.state.settings,
      printers,
      orders: this.state.orders.slice(0, 50),
      printJobs: this.state.printJobs.slice(0, 50),
      logs: this.state.logs.slice(0, 40),
      stats: {
        totalOrders: this.state.orders.length,
        confirmedToday: this.state.orders.filter(
          (o) => o.status === "confirmed_whatsapp" || o.status === "printed"
        ).length,
        queuedJobs: this.state.printJobs.filter(
          (j) => j.status === "queued" || j.status === "fetching"
        ).length,
        printedJobs: this.state.printJobs.filter((j) => j.status === "printed").length
      }
    };
  }

  addSseClient(res) {
    this.sseClients.add(res);
  }

  removeSseClient(res) {
    this.sseClients.delete(res);
  }

  broadcast(event, data) {
    const payload = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
    for (const res of this.sseClients) {
      try {
        res.write(payload);
      } catch {
        this.sseClients.delete(res);
      }
    }
  }
}

module.exports = { KitchenStore, getBerlinDateKey };
