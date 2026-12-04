/* ============================================================
   MC ISTANBUL — Kitchen Console Client (SSE + Simulator)
   ============================================================ */

"use strict";

let soundEnabled = true;
let rawbtAutoPrint = localStorage.getItem("mcistanbul-rawbt-auto") === "true";
let selectedOrderId = null;
let selectedEscPosBase64 = "";
let configuredLanIp = null;
let eventSource = null;
let latestState = null;

function esc(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fmtEur(num) {
  return `${Number(num || 0).toFixed(2).replace(".", ",")} €`;
}

function fmtTime(iso) {
  if (!iso) return "";
  try {
    return new Intl.DateTimeFormat("de-DE", {
      timeZone: "Europe/Berlin",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    }).format(new Date(iso));
  } catch {
    return iso.slice(11, 19);
  }
}

// Web Audio API Kitchen Bell Chime (zero external audio files)
function playKitchenChime() {
  if (!soundEnabled) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [880, 1174.66, 1318.51];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      const start = ctx.currentTime + i * 0.14;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.28, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.38);
    });
  } catch {}
}

async function apiFetch(path, options = {}) {
  const resp = await fetch(path, {
    credentials: "same-origin",
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });
  const data = await resp.json().catch(() => ({}));
  if (resp.status === 401 && path !== "/api/kitchen/login") {
    logout(false, false);
    throw new Error(data.error || "Unauthorized");
  }
  if (!resp.ok) throw new Error(data.error || `HTTP ${resp.status}`);
  return data;
}

function showConsole() {
  document.getElementById("pin-gate").hidden = true;
  document.getElementById("console-app").hidden = false;
}

function logout(showErr = false, callApi = true) {
  if (eventSource) {
    eventSource.close();
    eventSource = null;
  }
  if (callApi) {
    fetch("/api/kitchen/logout", { method: "POST", credentials: "same-origin" }).catch(() => {});
  }
  document.getElementById("console-app").hidden = true;
  document.getElementById("pin-gate").hidden = false;
  document.getElementById("pin-error").hidden = !showErr;
}

function connectSSE() {
  if (eventSource) eventSource.close();
  const pill = document.getElementById("sse-pill");
  // Authenticates automatically via HttpOnly SameSite=Strict session cookie (no secret in URL!)
  eventSource = new EventSource("/api/kitchen/events");

  eventSource.onopen = () => {
    pill.textContent = "● Canlı Bağlantı Aktif";
    pill.className = "status-pill";
  };

  eventSource.onerror = () => {
    pill.textContent = "● Yeniden Bağlanıyor...";
    pill.className = "status-pill status-pill--warn";
  };

  eventSource.addEventListener("state", (ev) => {
    try {
      const snap = JSON.parse(ev.data);
      renderState(snap);
    } catch {}
  });

  eventSource.addEventListener("new_order", async (ev) => {
    playKitchenChime();
    try {
      const { order } = JSON.parse(ev.data);
      if (order?.id) {
        const receipt = await selectOrder(order.id);
        if (rawbtAutoPrint && receipt?.escPosBase64) {
          triggerRawBtPrint(order.id, receipt.escPosBase64);
        }
      }
    } catch {}
  });
}

function buildRawBtIntentUrl(base64EscPos) {
  // Official 402d RawBT Android Chrome / Samsung Internet Intent URI
  return `intent:base64,${base64EscPos}#Intent;scheme=rawbt;package=ru.a402d.rawbtprinter;end;`;
}

function markOrderPrintedRawBt(orderId) {
  fetch(`/api/kitchen/mark-printed/${encodeURIComponent(orderId)}`, {
    method: "POST",
    credentials: "same-origin",
    keepalive: true,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ channel: "Android RawBT" })
  }).catch(() => {});
}

function triggerRawBtPrint(orderId, base64EscPos) {
  if (!base64EscPos) return;
  markOrderPrintedRawBt(orderId);
  window.location.href = buildRawBtIntentUrl(base64EscPos);
}

async function loadInitialState() {
  const data = await apiFetch("/api/kitchen/state");
  if (data.endpoints) {
    document.getElementById("ep-cloudprnt").value = data.endpoints.cloudPrntUrl;
    document.getElementById("ep-whatsapp").value = data.endpoints.whatsappWebhookUrl;
    configuredLanIp = data.endpoints.lanPrinterIp || null;
    const lanInput = document.getElementById("setting-lan-ip");
    if (lanInput) lanInput.value = configuredLanIp || "";
    const lanBtn = document.getElementById("btn-lan-print");
    if (lanBtn) {
      lanBtn.hidden = !configuredLanIp;
      if (configuredLanIp) lanBtn.textContent = `🖨️ LAN Bas (${configuredLanIp})`;
    }
  }
  renderState(data);
  if (!selectedOrderId && data.orders?.length) {
    selectOrder(data.orders[0].id);
  }
}

function renderState(snap) {
  latestState = snap;
  document.getElementById("stat-confirmed").textContent = snap.stats?.confirmedToday ?? 0;
  document.getElementById("stat-queued").textContent = snap.stats?.queuedJobs ?? 0;
  document.getElementById("stat-printed").textContent = snap.stats?.printedJobs ?? 0;

  const onlinePrinters = (snap.printers || []).filter((p) => p.online);
  document.getElementById("stat-printers").textContent = onlinePrinters.length;

  const printerPill = document.getElementById("printer-pill");
  if (onlinePrinters.length > 0) {
    const p = onlinePrinters[0];
    printerPill.textContent = `🖨️ Yazıcı Çevrimiçi (${p.mac})`;
    printerPill.className = "status-pill";
  } else if ((snap.printers || []).length > 0) {
    printerPill.textContent = `🖨️ Yazıcı Çevrimdışı (${snap.printers[0].mac})`;
    printerPill.className = "status-pill status-pill--off";
  } else {
    printerPill.textContent = "🖨️ Yazıcı Bağlantısı Bekleniyor";
    printerPill.className = "status-pill status-pill--warn";
  }

  // Sync settings controls
  if (snap.settings) {
    document.getElementById("setting-filter").value = snap.settings.printFilterMode || "structured";
    document.getElementById("setting-paper").value = String(snap.settings.paperWidth || 80);
    document.getElementById("setting-copies").value = String(snap.settings.printCopies || 1);
    document.getElementById("setting-buzzer").checked = snap.settings.printerBuzzer !== false;
  }

  // Render Orders
  const listEl = document.getElementById("orders-list");
  if (!snap.orders || snap.orders.length === 0) {
    listEl.innerHTML = `<div class="empty-state">Henüz sipariş yok. Yukarıdan örnek sipariş simüle edebilir veya siteden sipariş oluşturabilirsiniz.</div>`;
  } else {
    listEl.innerHTML = snap.orders
      .map((order) => {
        const badgeClass =
          order.status === "printed"
            ? "badge--printed"
            : order.status === "confirmed_whatsapp"
            ? "badge--confirmed"
            : "badge--awaiting";
        const badgeLabel =
          order.status === "printed"
            ? "✓ Fiş Basıldı"
            : order.status === "confirmed_whatsapp"
            ? "⏳ Kuyrukta / WhatsApp Onaylı"
            : "💬 WhatsApp Gönderimi Bekleniyor";

        const itemsHtml = order.items?.length
          ? order.items.map((it) => `<div><strong>${it.quantity}x</strong> ${esc(it.name)}</div>`).join("")
          : `<div>${esc((order.rawMessage || "").slice(0, 140))}</div>`;

        return `
          <article class="order-card ${selectedOrderId === order.id ? "selected" : ""}" data-order-id="${esc(order.id)}">
            <div class="order-top">
              <span class="order-no">#${esc(order.orderNumber)}</span>
              <span class="order-badge ${badgeClass}">${badgeLabel}</span>
            </div>
            <div class="order-customer">
              👤 <strong>${esc(order.customerName || "Müşteri")}</strong>
              ${order.customerPhone ? ` &bull; 📞 ${esc(order.customerPhone)}` : ""}
              &bull; 🕐 ${fmtTime(order.confirmedAt || order.createdAt)}
              &bull; ${/liefer/i.test(order.orderType || "") ? "🚗" : "🛍️"} <strong>${esc(order.orderType || "Abholung")}</strong>
            </div>
            ${
              order.deliveryAddress || order.deliveryTown
                ? `<div class="order-note-box">📍 <strong>${esc(order.deliveryTown || "")}</strong>${order.deliveryAddress ? ` — ${esc(order.deliveryAddress)}` : ""}${order.deliveryFee ? ` (+${fmtEur(order.deliveryFee)})` : ""}</div>`
                : ""
            }
            <div class="order-items-mini">${itemsHtml}</div>
            ${order.note ? `<div class="order-note-box">Not: ${esc(order.note)}</div>` : ""}
            <div class="order-actions">
              <span class="order-total">${order.total ? fmtEur(order.total) : "Serbest Mesaj"}</span>
              <div class="k-head-tools">
                ${
                  order.status === "awaiting_whatsapp"
                    ? `<button type="button" class="k-btn k-btn-gold k-btn-sm" data-sim-draft="${esc(order.id)}">📩 WhatsApp'tan Geldi Simüle Et</button>`
                    : `<button type="button" class="k-btn k-btn-ghost k-btn-sm" data-reprint="${esc(order.id)}">🔁 Tekrar Yazdır</button>`
                }
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // Render Logs
  const logsEl = document.getElementById("logs-list");
  logsEl.innerHTML = (snap.logs || [])
    .map(
      (log) =>
        `<div class="log-row log-row--${esc(log.level)}">[${fmtTime(log.at)}] ${esc(log.message)}</div>`
    )
    .join("");

  if (!selectedOrderId && snap.orders?.length) {
    selectOrder(snap.orders[0].id);
  }
}

async function selectOrder(orderId) {
  selectedOrderId = orderId;
  document.querySelectorAll(".order-card").forEach((el) => {
    el.classList.toggle("selected", el.dataset.orderId === orderId);
  });

  try {
    const data = await apiFetch(`/api/kitchen/receipt/${encodeURIComponent(orderId)}`);
    selectedEscPosBase64 = data.escPosBase64 || "";
    const paperEl = document.getElementById("receipt-preview");
    paperEl.textContent = data.plainText;
    paperEl.style.maxWidth = Number(data.paperWidth) === 58 ? "265px" : "340px";
    document.getElementById("receipt-meta").textContent =
      `ESC/POS (RawBT / LAN): ${data.escPosBytes} byte • StarPRNT: ${data.starPrntBytes} byte • ${data.paperWidth || 80}mm Termal Format`;
    const rawbtBtn = document.getElementById("btn-rawbt-print");
    if (rawbtBtn) {
      if (selectedEscPosBase64) {
        rawbtBtn.setAttribute("href", buildRawBtIntentUrl(selectedEscPosBase64));
        rawbtBtn.setAttribute("aria-disabled", "false");
      } else {
        rawbtBtn.setAttribute("href", "#");
        rawbtBtn.setAttribute("aria-disabled", "true");
      }
    }
    const lanBtn = document.getElementById("btn-lan-print");
    if (lanBtn && configuredLanIp) lanBtn.disabled = false;
    document.getElementById("btn-reprint-selected").disabled = false;
    document.getElementById("btn-browser-print").disabled = false;
    return data;
  } catch {
    return null;
  }
}

// ─────────────────────────────────────────────
// INIT & EVENTS
// ─────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  const pinForm = document.getElementById("pin-form");
  const pinInput = document.getElementById("pin-input");

  pinForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const errEl = document.getElementById("pin-error");
    errEl.hidden = true;
    const password = pinInput.value.trim();
    try {
      await apiFetch("/api/kitchen/login", {
        method: "POST",
        body: JSON.stringify({ password })
      });
      pinInput.value = "";
      await loadInitialState();
      showConsole();
      connectSSE();
    } catch (err) {
      errEl.textContent = err.message || "Hatalı şifre.";
      errEl.hidden = false;
    }
  });

  // Check if already logged in via existing HttpOnly session cookie
  loadInitialState()
    .then(() => {
      showConsole();
      connectSSE();
    })
    .catch(() => logout(false, false));

  document.getElementById("logout-btn").addEventListener("click", () => logout(false, true));

  const rawbtAutoBtn = document.getElementById("rawbt-auto-btn");
  const syncRawbtAutoBtn = () => {
    if (!rawbtAutoBtn) return;
    rawbtAutoBtn.textContent = rawbtAutoPrint ? "📱 Oto-Baskı (RawBT): AÇIK" : "📱 Oto-Baskı (RawBT): Kapalı";
    rawbtAutoBtn.className = rawbtAutoPrint ? "k-btn k-btn-gold" : "k-btn k-btn-ghost";
  };
  syncRawbtAutoBtn();
  rawbtAutoBtn?.addEventListener("click", () => {
    rawbtAutoPrint = !rawbtAutoPrint;
    localStorage.setItem("mcistanbul-rawbt-auto", String(rawbtAutoPrint));
    syncRawbtAutoBtn();
  });

  document.getElementById("sound-toggle-btn").addEventListener("click", (e) => {
    soundEnabled = !soundEnabled;
    e.currentTarget.textContent = soundEnabled ? "🔔 Ses: Açık" : "🔕 Ses: Kapalı";
    if (soundEnabled) playKitchenChime();
  });

  // Orders delegation
  document.getElementById("orders-list").addEventListener("click", async (e) => {
    const simDraftBtn = e.target.closest("[data-sim-draft]");
    if (simDraftBtn) {
      e.stopPropagation();
      simDraftBtn.disabled = true;
      await apiFetch("/api/kitchen/simulate-whatsapp", {
        method: "POST",
        body: JSON.stringify({ draftOrderId: simDraftBtn.dataset.simDraft })
      });
      return;
    }

    const reprintBtn = e.target.closest("[data-reprint]");
    if (reprintBtn) {
      e.stopPropagation();
      reprintBtn.disabled = true;
      await apiFetch(`/api/kitchen/reprint/${encodeURIComponent(reprintBtn.dataset.reprint)}`, {
        method: "POST"
      });
      reprintBtn.disabled = false;
      return;
    }

    const card = e.target.closest(".order-card");
    if (card) selectOrder(card.dataset.orderId);
  });

  // Simulator Buttons
  document.getElementById("btn-sim-order").addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    btn.disabled = true;
    try {
      const res = await apiFetch("/api/kitchen/simulate-whatsapp", { method: "POST", body: "{}" });
      const createdId = res?.processed?.[0]?.order?.id;
      if (createdId) await selectOrder(createdId);
    } finally {
      btn.disabled = false;
    }
  });

  document.getElementById("btn-sim-poll").addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    btn.disabled = true;
    try {
      const res = await apiFetch("/api/kitchen/simulate-printer-poll", { method: "POST" });
      if (res.jobReady && res.plainText) {
        document.getElementById("receipt-preview").textContent = res.plainText;
      }
    } finally {
      btn.disabled = false;
    }
  });

  document.getElementById("btn-send-custom-wa").addEventListener("click", async () => {
    const box = document.getElementById("custom-wa-input");
    const text = box.value.trim();
    if (!text) return;
    await apiFetch("/api/kitchen/simulate-whatsapp", {
      method: "POST",
      body: JSON.stringify({ text, senderName: "Manuel Test" })
    });
    box.value = "";
  });

  document.getElementById("btn-lan-print")?.addEventListener("click", async (e) => {
    if (!selectedOrderId) return;
    const btn = e.currentTarget;
    btn.disabled = true;
    try {
      await apiFetch(`/api/kitchen/print-lan/${encodeURIComponent(selectedOrderId)}`, { method: "POST" });
    } catch (err) {
      alert(`LAN yazıcı hatası: ${err.message}`);
    } finally {
      btn.disabled = false;
    }
  });

  document.getElementById("btn-rawbt-print").addEventListener("click", (e) => {
    if (!selectedOrderId || !selectedEscPosBase64) {
      e.preventDefault();
      return;
    }
    markOrderPrintedRawBt(selectedOrderId);
  });

  document.getElementById("btn-reprint-selected").addEventListener("click", async () => {
    if (!selectedOrderId) return;
    await apiFetch(`/api/kitchen/reprint/${encodeURIComponent(selectedOrderId)}`, { method: "POST" });
  });

  document.getElementById("btn-browser-print").addEventListener("click", () => {
    window.print();
  });

  // Live settings updates
  const saveSettings = async () => {
    await apiFetch("/api/kitchen/settings", {
      method: "POST",
      body: JSON.stringify({
        printFilterMode: document.getElementById("setting-filter").value,
        paperWidth: parseInt(document.getElementById("setting-paper").value, 10),
        printCopies: parseInt(document.getElementById("setting-copies").value, 10),
        printerBuzzer: document.getElementById("setting-buzzer").checked
      })
    }).catch(() => {});
    if (selectedOrderId) selectOrder(selectedOrderId);
  };
  document.getElementById("setting-filter").addEventListener("change", saveSettings);
  document.getElementById("setting-paper").addEventListener("change", saveSettings);
  document.getElementById("setting-copies").addEventListener("change", saveSettings);
  document.getElementById("setting-buzzer").addEventListener("change", saveSettings);

  document.getElementById("btn-save-lan-ip")?.addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    const ipVal = document.getElementById("setting-lan-ip").value.trim();
    const res = await apiFetch("/api/kitchen/settings", {
      method: "POST",
      body: JSON.stringify({ lanPrinterIp: ipVal })
    });
    configuredLanIp = res.lanPrinterIp || null;
    const lanBtn = document.getElementById("btn-lan-print");
    if (lanBtn) {
      lanBtn.hidden = !configuredLanIp;
      lanBtn.disabled = !selectedOrderId;
      if (configuredLanIp) lanBtn.textContent = `🖨️ LAN Bas (${configuredLanIp})`;
    }
    const orig = btn.textContent;
    btn.textContent = "Kaydedildi ✓";
    setTimeout(() => { btn.textContent = orig; }, 1600);
  });

  // Copy buttons
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const input = document.getElementById(btn.dataset.copy);
      if (!input) return;
      await navigator.clipboard.writeText(input.value).catch(() => {});
      const orig = btn.textContent;
      btn.textContent = "Kopyalandı ✓";
      setTimeout(() => { btn.textContent = orig; }, 1600);
    });
  });
});
