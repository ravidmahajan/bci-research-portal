/**
 * Public Homepage Visitor Counter + Invisible Owner-Only Telemetry Console
 *
 * - Regular visitors see ONLY the aggregate visitor counts at the bottom of the Homepage.
 * - No admin links, buttons, or hints appear anywhere in the public UI.
 * - Navigating to `/?owner=1` opens the server-verified private telemetry console
 *   protected by the `ANALYTICS_ADMIN_KEY` Netlify Environment Variable.
 */
"use strict";

(function () {
  const OWNER_SESSION_KEY = "bioscan_owner_token_session";
  const VISITOR_ID_KEY = "bioscan_vid_v1";

  const OAState = {
    token: "",
    data: null,
    activeTab: "humans",
    search: "",
  };

  function aEsc(v) {
    return String(v ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function fmtNum(n) {
    if (typeof n !== "number" || !Number.isFinite(n)) return "—";
    return n.toLocaleString();
  }

  function fmtTime(iso) {
    if (!iso) return "—";
    try {
      const d = new Date(iso);
      return d.toLocaleString(undefined, {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return String(iso);
    }
  }

  function getOrCreateVisitorId() {
    try {
      let vid = localStorage.getItem(VISITOR_ID_KEY);
      if (!vid) {
        vid =
          (typeof crypto !== "undefined" && crypto.randomUUID
            ? crypto.randomUUID().replaceAll("-", "")
            : Math.random().toString(36).slice(2) + Date.now().toString(36)
          ).slice(0, 32);
        localStorage.setItem(VISITOR_ID_KEY, vid);
      }
      return vid;
    } catch {
      return "";
    }
  }

  function formatLocation(v) {
    const parts = [v.city, v.region, v.country]
      .map((s) => String(s || "").trim())
      .filter((s) => s && s.toLowerCase() !== "unknown");
    const unique = [];
    parts.forEach((p) => {
      if (!unique.includes(p)) unique.push(p);
    });
    return unique.length ? unique.join(", ") : "Unknown location";
  }

  function shortUA(ua) {
    const s = String(ua || "");
    if (!s) return "Unknown client";
    const device = /Mobile|Android|iPhone|iPad/i.test(s) ? (/iPad|Tablet/i.test(s) ? "Tablet" : "Mobile") : "Desktop";
    let browser = "Browser";
    if (/Edg\//i.test(s)) browser = "Edge";
    else if (/Chrome\//i.test(s) && !/Chromium/i.test(s)) browser = "Chrome";
    else if (/Firefox\//i.test(s)) browser = "Firefox";
    else if (/Safari\//i.test(s) && !/Chrome/i.test(s)) browser = "Safari";

    let os = "";
    if (/Windows/i.test(s)) os = "Windows";
    else if (/Macintosh|Mac OS/i.test(s)) os = "macOS";
    else if (/Android/i.test(s)) os = "Android";
    else if (/iPhone|iPad|iOS/i.test(s)) os = "iOS";
    else if (/Linux/i.test(s)) os = "Linux";

    return os ? `${device} · ${browser} · ${os}` : `${device} · ${browser}`;
  }

  function renderPublicCounts(payload) {
    const uniqEl = document.getElementById("pub-unique-visitors");
    const uniqLbl = document.getElementById("pub-unique-label");
    const totEl = document.getElementById("pub-total-visits");
    const totLbl = document.getElementById("pub-visits-label");
    if (uniqEl && typeof payload?.uniqueVisitors === "number") {
      uniqEl.textContent = fmtNum(payload.uniqueVisitors);
      if (uniqLbl) uniqLbl.textContent = payload.uniqueVisitors === 1 ? "unique visitor" : "unique visitors";
    }
    if (totEl && typeof payload?.totalVisits === "number") {
      totEl.textContent = fmtNum(payload.totalVisits);
      if (totLbl) totLbl.textContent = payload.totalVisits === 1 ? "total visit" : "total visits";
    }
  }

  async function trackPublicVisit() {
    try {
      const isOwnerParam = new URLSearchParams(window.location.search).get("owner") === "1";
      // Do not inflate public visit count when owner opens the admin console parameter directly
      const method = isOwnerParam ? "GET" : "POST";
      const visitorId = isOwnerParam ? "" : getOrCreateVisitorId();
      const opts = {
        method,
        cache: "no-store",
        headers: method === "POST" ? { "Content-Type": "application/json" } : undefined,
        body:
          method === "POST"
            ? JSON.stringify({
                path: window.location.pathname || "/",
                referrer: document.referrer || "Direct",
                webdriver: Boolean(navigator.webdriver),
                visitorId,
              })
            : undefined,
      };
      const res = await fetch("/api/track", opts);
      if (!res.ok) return;
      const data = await res.json();
      renderPublicCounts(data);
    } catch {
      // Silently ignore offline/preview errors without disturbing UX
    }
  }

  // ---------------------------------------------------------------------------
  // Private Owner Analytics Console (only opened via /?owner=1)
  // ---------------------------------------------------------------------------
  function setOwnerAuthUI(authenticated) {
    const authView = document.getElementById("oa-auth-view");
    const dashView = document.getElementById("oa-dash-view");
    const btns = ["oa-refresh-btn", "oa-export-csv", "oa-export-json", "oa-clear-btn", "oa-logout-btn"];
    if (authView) authView.style.display = authenticated ? "none" : "block";
    if (dashView) dashView.style.display = authenticated ? "block" : "none";
    btns.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.style.display = authenticated ? "inline-flex" : "none";
    });
  }

  function showAuthError(msg) {
    const el = document.getElementById("oa-auth-error");
    if (!el) return;
    if (!msg) {
      el.style.display = "none";
      el.textContent = "";
    } else {
      el.style.display = "block";
      el.textContent = msg;
    }
  }

  async function fetchOwnerAnalytics(token, action) {
    const res = await fetch("/api/owner-analytics", {
      method: "POST",
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(action ? { action } : {}),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(json.error || `HTTP ${res.status}`);
      err.status = res.status;
      throw err;
    }
    return json;
  }

  function renderOwnerKpis(summary) {
    const el = document.getElementById("oa-kpis");
    if (!el || !summary) return;
    el.innerHTML = `
      <div class="oa-kpi">
        <span>UNIQUE VISITORS</span>
        <strong>${fmtNum(summary.uniqueVisitors)}</strong>
        <small>Distinct IP + browser visitors</small>
      </div>
      <div class="oa-kpi">
        <span>TOTAL VISITS</span>
        <strong>${fmtNum(summary.totalVisits)}</strong>
        <small>Verified human page loads</small>
      </div>
      <div class="oa-kpi">
        <span>COUNTRIES</span>
        <strong>${fmtNum(summary.uniqueCountries)}</strong>
        <small>Distinct Edge GeoIP regions</small>
      </div>
      <div class="oa-kpi">
        <span>BOT &amp; CRAWLER HITS</span>
        <strong>${fmtNum(summary.totalBotHits)}</strong>
        <small>${fmtNum(summary.blockedBotHits)} blocked · ${fmtNum(summary.searchBotHits)} search allowed</small>
      </div>
    `;
  }

  function renderCountryStrip(countries) {
    if (!countries || !countries.length) return "";
    const pills = countries
      .slice(0, 12)
      .map(
        (c) => `
        <span class="oa-geo-pill">
          <b>${aEsc(c.countryCode || "XX")}</b>
          ${aEsc(c.country || "Unknown")}
          <em>${fmtNum(c.visitors)} IP${c.visitors === 1 ? "" : "s"} (${fmtNum(c.visits)})</em>
        </span>
      `
      )
      .join("");
    return `<div class="oa-sub-strip"><span class="oa-sub-label">TOP ORIGINS</span><div class="oa-geo-pills">${pills}</div></div>`;
  }

  function renderBotStrip(botSummary) {
    if (!botSummary || !botSummary.length) return "";
    const pills = botSummary
      .slice(0, 12)
      .map(
        (b) => `
        <span class="oa-geo-pill ${b.blocked > 0 ? "is-blocked" : "is-allowed"}">
          <b>${aEsc(b.botName)}</b>
          <em>${fmtNum(b.hits)} hit${b.hits === 1 ? "" : "s"}${b.blocked ? ` · ${b.blocked} blocked` : " · allowed"}</em>
        </span>
      `
      )
      .join("");
    return `<div class="oa-sub-strip"><span class="oa-sub-label">DETECTED BOTS</span><div class="oa-geo-pills">${pills}</div></div>`;
  }

  function renderOwnerContent() {
    const root = document.getElementById("oa-content");
    if (!root || !OAState.data) return;
    const q = OAState.search.trim().toLowerCase();

    if (OAState.activeTab === "humans") {
      const rows = (OAState.data.uniqueIps || []).filter((v) => {
        if (!q) return true;
        return [v.ip, v.city, v.region, v.country, v.countryCode, v.referrer, v.userAgent]
          .join(" ")
          .toLowerCase()
          .includes(q);
      });

      const body = rows.length
        ? rows
            .map(
              (v) => `
            <tr>
              <td class="oa-mono">${aEsc(v.ip)}</td>
              <td>
                <span class="oa-cc">${aEsc(v.countryCode || "XX")}</span>
                ${aEsc(formatLocation(v))}
              </td>
              <td class="oa-mono">${fmtNum(v.visits || 1)}</td>
              <td class="oa-mono">${aEsc(fmtTime(v.lastSeen))}</td>
              <td>${aEsc(v.referrer || "Direct")}</td>
              <td title="${aEsc(v.userAgent || "")}">${aEsc(shortUA(v.userAgent))}</td>
            </tr>
          `
            )
            .join("")
        : `<tr><td colspan="6" class="oa-empty">No matching human visitor records yet.</td></tr>`;

      root.innerHTML = `
        ${renderCountryStrip(OAState.data.countries)}
        <div class="table-wrap oa-table-wrap">
          <table>
            <thead>
              <tr><th>IP Address</th><th>Location (Edge GeoIP)</th><th>Visits</th><th>Last Seen</th><th>Referrer</th><th>Client</th></tr>
            </thead>
            <tbody>${body}</tbody>
          </table>
        </div>
      `;
      return;
    }

    if (OAState.activeTab === "bots") {
      const rows = (OAState.data.recentBots || []).filter((b) => {
        if (!q) return true;
        return [b.ip, b.botName, b.botCategory, b.path, b.city, b.country, b.userAgent]
          .join(" ")
          .toLowerCase()
          .includes(q);
      });

      const body = rows.length
        ? rows
            .map((b) => {
              const badgeCls = b.blocked ? "oa-badge-block" : "oa-badge-ok";
              const badgeTxt = b.blocked ? "BLOCKED 403" : "ALLOWED 200";
              const catTxt =
                b.botCategory === "ai_bot"
                  ? "AI Crawler"
                  : b.botCategory === "search_bot"
                  ? "Search Engine"
                  : "Scraper / Bot";
              return `
                <tr>
                  <td class="oa-mono">${aEsc(fmtTime(b.timestamp))}</td>
                  <td><strong>${aEsc(b.botName || "Unknown")}</strong> <span class="oa-cat-tag">${aEsc(catTxt)}</span></td>
                  <td><span class="${badgeCls}">${badgeTxt}</span></td>
                  <td class="oa-mono">${aEsc(b.ip)}</td>
                  <td><span class="oa-cc">${aEsc(b.countryCode || "XX")}</span> ${aEsc(formatLocation(b))}</td>
                  <td class="oa-mono">${aEsc(b.path || "/")}</td>
                </tr>
              `;
            })
            .join("")
        : `<tr><td colspan="6" class="oa-empty">No bot or crawler hits recorded yet.</td></tr>`;

      root.innerHTML = `
        ${renderBotStrip(OAState.data.botSummary)}
        <div class="table-wrap oa-table-wrap">
          <table>
            <thead>
              <tr><th>Time</th><th>Bot / Category</th><th>Action</th><th>IP Address</th><th>Origin</th><th>Path</th></tr>
            </thead>
            <tbody>${body}</tbody>
          </table>
        </div>
      `;
      return;
    }

    // Recent Human Session Log
    const rows = (OAState.data.recentHumans || []).filter((h) => {
      if (!q) return true;
      return [h.ip, h.city, h.region, h.country, h.path, h.referrer, h.userAgent]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });

    const body = rows.length
      ? rows
          .map(
            (h) => `
          <tr>
            <td class="oa-mono">${aEsc(fmtTime(h.timestamp))}</td>
            <td class="oa-mono">${aEsc(h.ip)}</td>
            <td><span class="oa-cc">${aEsc(h.countryCode || "XX")}</span> ${aEsc(formatLocation(h))}</td>
            <td class="oa-mono">${aEsc(h.path || "/")}</td>
            <td>${aEsc(h.referrer || "Direct")}</td>
            <td>${h.isNewUnique ? `<span class="oa-badge-ok">NEW</span>` : `<span class="oa-cat-tag">RETURN</span>`}</td>
          </tr>
        `
          )
          .join("")
      : `<tr><td colspan="6" class="oa-empty">No human sessions logged yet.</td></tr>`;

    root.innerHTML = `
      <div class="table-wrap oa-table-wrap">
        <table>
          <thead>
            <tr><th>Time</th><th>IP Address</th><th>Location</th><th>Path</th><th>Referrer</th><th>Type</th></tr>
          </thead>
          <tbody>${body}</tbody>
        </table>
      </div>
    `;
  }

  async function loadOwnerDashboard(token) {
    showAuthError("");
    const btn = document.getElementById("oa-unlock-btn");
    if (btn) btn.disabled = true;
    try {
      const data = await fetchOwnerAnalytics(token);
      OAState.token = token;
      OAState.data = data;
      try {
        sessionStorage.setItem(OWNER_SESSION_KEY, token);
      } catch {
        // ignore storage errors
      }
      setOwnerAuthUI(true);
      renderOwnerKpis(data.summary);
      renderOwnerContent();
      renderPublicCounts({
        uniqueVisitors: data.summary?.uniqueVisitors,
        totalVisits: data.summary?.totalVisits,
      });
    } catch (err) {
      if (err.status === 401) {
        try {
          sessionStorage.removeItem(OWNER_SESSION_KEY);
        } catch {
          // ignore
        }
      }
      setOwnerAuthUI(false);
      showAuthError(err.message || "Unable to unlock analytics.");
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      URL.revokeObjectURL(a.href);
      a.remove();
    }, 300);
  }

  function exportCsv() {
    if (!OAState.data) return;
    const csvCell = (v) => `"${String(v ?? "").replaceAll('"', '""')}"`;
    const lines = [
      ["type", "timestamp", "ip", "country_code", "country", "region", "city", "bot_name", "bot_category", "blocked", "path", "referrer", "user_agent"].join(","),
    ];
    (OAState.data.recentHumans || []).forEach((h) => {
      lines.push(
        ["human", h.timestamp, h.ip, h.countryCode, h.country, h.region, h.city, "", "", "false", h.path, h.referrer, h.userAgent]
          .map(csvCell)
          .join(",")
      );
    });
    (OAState.data.recentBots || []).forEach((b) => {
      lines.push(
        ["bot", b.timestamp, b.ip, b.countryCode, b.country, b.region, b.city, b.botName, b.botCategory, String(Boolean(b.blocked)), b.path, "", b.userAgent]
          .map(csvCell)
          .join(",")
      );
    });
    downloadFile("bioscan_owner_telemetry.csv", lines.join("\n") + "\n", "text/csv;charset=utf-8");
  }

  function openOwnerModal() {
    const dlg = document.getElementById("owner-analytics-dialog");
    if (!dlg) return;
    if (!dlg.open) dlg.showModal();

    let saved = "";
    try {
      saved = sessionStorage.getItem(OWNER_SESSION_KEY) || "";
    } catch {
      saved = "";
    }
    if (saved) {
      loadOwnerDashboard(saved);
    } else {
      setOwnerAuthUI(false);
      document.getElementById("oa-passkey-input")?.focus();
    }
  }

  function initOwnerConsole() {
    const dlg = document.getElementById("owner-analytics-dialog");
    if (!dlg) return;

    document.getElementById("oa-close-btn")?.addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();
    });

    document.getElementById("oa-auth-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("oa-passkey-input");
      const token = (input?.value || "").trim();
      if (!token) return;
      if (input) input.value = "";
      loadOwnerDashboard(token);
    });

    document.getElementById("oa-refresh-btn")?.addEventListener("click", () => {
      if (OAState.token) loadOwnerDashboard(OAState.token);
    });

    document.getElementById("oa-logout-btn")?.addEventListener("click", () => {
      OAState.token = "";
      OAState.data = null;
      try {
        sessionStorage.removeItem(OWNER_SESSION_KEY);
      } catch {
        // ignore
      }
      setOwnerAuthUI(false);
      showAuthError("");
    });

    document.getElementById("oa-export-csv")?.addEventListener("click", exportCsv);
    document.getElementById("oa-export-json")?.addEventListener("click", () => {
      if (!OAState.data) return;
      downloadFile("bioscan_owner_telemetry.json", JSON.stringify(OAState.data, null, 2), "application/json;charset=utf-8");
    });

    document.getElementById("oa-clear-btn")?.addEventListener("click", async () => {
      if (!OAState.token) return;
      if (!window.confirm("Clear all stored visitor counts, IP records, and bot logs?")) return;
      try {
        await fetchOwnerAnalytics(OAState.token, "clear");
        await loadOwnerDashboard(OAState.token);
      } catch (err) {
        showAuthError(err.message || "Clear failed.");
      }
    });

    document.querySelectorAll("#oa-tabs .pill-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        OAState.activeTab = btn.dataset.oaTab;
        document.querySelectorAll("#oa-tabs .pill-opt").forEach((b) => {
          b.classList.toggle("active", b.dataset.oaTab === OAState.activeTab);
        });
        renderOwnerContent();
      });
    });

    document.getElementById("oa-search")?.addEventListener("input", (e) => {
      OAState.search = e.target.value || "";
      renderOwnerContent();
    });

    // Invisible trigger: only opens when owner visits /?owner=1
    const params = new URLSearchParams(window.location.search);
    if (params.get("owner") === "1") {
      // Remove ?owner=1 from visible address bar cleanly
      try {
        params.delete("owner");
        const cleanUrl = window.location.pathname + (params.toString() ? `?${params.toString()}` : "") + window.location.hash;
        window.history.replaceState({}, "", cleanUrl);
      } catch {
        // ignore
      }
      openOwnerModal();
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    trackPublicVisit();
    initOwnerConsole();
  });
})();
