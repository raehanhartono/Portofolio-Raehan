/**
 * ============================================================================
 * API CLIENT — GOOGLE DRIVE & GOOGLE APPS SCRIPT INTEGRATION
 * ============================================================================
 */
(function (window) {
  "use strict";

  function getConfig() {
    return window.PORTFOLIO_CONFIG || {};
  }

  /**
   * Ekstrak Google Drive File ID dari berbagai format URL GDrive atau raw ID.
   */
  function extractDriveId(input) {
    if (!input || typeof input !== "string") return "";
    const trimmed = input.trim();
    if (!trimmed) return "";

    // Format /file/d/<ID>/view atau /d/<ID>/
    const fileMatch = trimmed.match(/\/d\/([a-zA-Z0-9_-]{15,})/);
    if (fileMatch) return fileMatch[1];

    // Format ?id=<ID> atau &id=<ID>
    const queryMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]{15,})/);
    if (queryMatch) return queryMatch[1];

    // Format /folders/<ID>
    const folderMatch = trimmed.match(/\/folders\/([a-zA-Z0-9_-]{15,})/);
    if (folderMatch) return folderMatch[1];

    // Jika user langsung mengisi File ID
    if (/^[a-zA-Z0-9_-]{15,}$/.test(trimmed)) return trimmed;

    return "";
  }

  /**
   * Konversi link/ID Google Drive menjadi direct image URL (atau return URL asli jika bukan GDrive).
   */
  function toDriveImageUrl(urlOrId, width = 1400) {
    if (!urlOrId) return "";
    const id = extractDriveId(urlOrId);
    if (!id) return urlOrId;
    return `https://drive.google.com/thumbnail?id=${id}&sz=w${width}`;
  }

  /**
   * Konversi link/ID Google Drive menjadi URL preview/view yang aman dibuka di tab baru.
   */
  function toDriveViewUrl(urlOrId) {
    if (!urlOrId) return "";
    const id = extractDriveId(urlOrId);
    if (!id) return urlOrId;
    if (urlOrId.includes("/folders/")) {
      return `https://drive.google.com/drive/folders/${id}`;
    }
    return `https://drive.google.com/file/d/${id}/view`;
  }

  /**
   * Ambil link Google Drive berdasarkan key pada config.GDRIVE_LINKS
   */
  function resolveDriveLinkByKey(key) {
    const cfg = getConfig();
    const raw = (cfg.GDRIVE_LINKS && cfg.GDRIVE_LINKS[key]) || "";
    return raw ? toDriveViewUrl(raw) : "";
  }

  function hasAppsScript() {
    const url = (getConfig().APPS_SCRIPT_URL || "").trim();
    return Boolean(url && url.startsWith("https://script.google.com/"));
  }

  /**
   * GET initial data dari Google Apps Script (?action=init)
   */
  async function fetchInitData() {
    const cfg = getConfig();
    const localCount = Number(localStorage.getItem("raehan_coffee_count") || cfg.profile?.initialCoffeeCount || 306);

    if (!hasAppsScript()) {
      return { ok: true, mode: "local", coffeeCount: localCount };
    }

    try {
      const sep = cfg.APPS_SCRIPT_URL.includes("?") ? "&" : "?";
      const res = await fetch(`${cfg.APPS_SCRIPT_URL}${sep}action=init`, {
        method: "GET",
        redirect: "follow"
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (typeof data.coffeeCount === "number") {
        localStorage.setItem("raehan_coffee_count", String(data.coffeeCount));
      }
      return { ok: true, mode: "apps-script", ...data };
    } catch (err) {
      console.warn("Apps Script init fallback:", err);
      return { ok: false, mode: "fallback", coffeeCount: localCount, error: err.message };
    }
  }

  /**
   * Opsional: Ambil daftar file dari folder Google Drive via Apps Script (?action=drive&folderId=...)
   */
  async function fetchDriveFolderFiles(folderId) {
    const cfg = getConfig();
    const cleanId = extractDriveId(folderId || cfg.GDRIVE_MEDIA_FOLDER_ID || "");
    if (!hasAppsScript() || !cleanId) return [];

    try {
      const sep = cfg.APPS_SCRIPT_URL.includes("?") ? "&" : "?";
      const res = await fetch(
        `${cfg.APPS_SCRIPT_URL}${sep}action=drive&folderId=${encodeURIComponent(cleanId)}`,
        { method: "GET", redirect: "follow" }
      );
      if (!res.ok) return [];
      const data = await res.json();
      return Array.isArray(data.files) ? data.files : [];
    } catch (err) {
      console.warn("Drive folder fetch error:", err);
      return [];
    }
  }

  /**
   * Tambah counter apresiasi / coffee via Google Apps Script
   */
  async function incrementCoffee() {
    const cfg = getConfig();
    const current = Number(localStorage.getItem("raehan_coffee_count") || cfg.profile?.initialCoffeeCount || 306);
    const optimistic = current + 1;
    localStorage.setItem("raehan_coffee_count", String(optimistic));

    if (!hasAppsScript()) {
      return { ok: true, mode: "local", coffeeCount: optimistic };
    }

    try {
      const res = await fetch(cfg.APPS_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "coffee" }),
        redirect: "follow"
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (typeof data.coffeeCount === "number") {
        localStorage.setItem("raehan_coffee_count", String(data.coffeeCount));
        return { ok: true, mode: "apps-script", coffeeCount: data.coffeeCount };
      }
      return { ok: true, mode: "apps-script", coffeeCount: optimistic };
    } catch (err) {
      console.warn("Coffee increment fallback:", err);
      return { ok: false, mode: "fallback", coffeeCount: optimistic };
    }
  }

  /**
   * Kirim pesan form kontak ke Google Apps Script (disimpan ke Sheet + email ke Raehan)
   */
  async function sendContactMessage(payload) {
    const cfg = getConfig();
    if (!hasAppsScript()) {
      return {
        ok: true,
        mode: "demo",
        message: "Mode demo lokal aktif. Isi APPS_SCRIPT_URL di js/config.js untuk menyimpan ke Google Sheets & kirim email otomatis."
      };
    }

    const res = await fetch(cfg.APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "contact",
        name: payload.name,
        email: payload.email,
        message: payload.message,
        sourceUrl: window.location.href
      }),
      redirect: "follow"
    });

    if (!res.ok) {
      throw new Error(`Server merespons status ${res.status}`);
    }

    const data = await res.json();
    if (data.status === "error") {
      throw new Error(data.message || "Gagal mengirim pesan.");
    }
    return {
      ok: true,
      mode: "apps-script",
      message: data.message || "Pesan berhasil terkirim ke email & Google Sheets Raehan!"
    };
  }

  window.PortfolioAPI = {
    extractDriveId,
    toDriveImageUrl,
    toDriveViewUrl,
    resolveDriveLinkByKey,
    hasAppsScript,
    fetchInitData,
    fetchDriveFolderFiles,
    incrementCoffee,
    sendContactMessage
  };
})(window);
