"use client";

// Tiny visit tracking. Sends a beacon to /api/track, which stores it in Supabase (when connected).
// No cookies and no personal data: a random browser id kept in localStorage, the page path and where the visit came from.

export const SESSION_KEY = "soomoo-sid";
export const SOURCE_KEY = "soomoo-src";
export const CODE_KEY = "soomoo-code";

function sid() {
  try {
    let id = localStorage.getItem(SESSION_KEY);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    return "";
  }
}

export function track(type: "page_view" | "add_to_bag", extra: { path?: string; product?: string } = {}) {
  try {
    const body = JSON.stringify({
      type,
      path: extra.path ?? window.location.pathname,
      product: extra.product,
      sid: sid(),
      source: sessionStorage.getItem(SOURCE_KEY) ?? undefined,
    });
    if (!navigator.sendBeacon?.("/api/track", new Blob([body], { type: "application/json" }))) {
      void fetch("/api/track", { method: "POST", body, keepalive: true, headers: { "content-type": "application/json" } });
    }
  } catch {
    /* tracking must never break the page */
  }
}

// A link like soomoo.example/shop?code=WELCOME10 (posted in the WhatsApp channel) remembers the code until the bag,
// where it is applied for the customer. Kept in localStorage so it survives closing the tab.
export function captureCode() {
  try {
    const raw = new URLSearchParams(window.location.search).get("code") ?? "";
    const code = raw.toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 40);
    if (code) localStorage.setItem(CODE_KEY, code);
  } catch {
    /* ignore */
  }
}

// Remember where this visit came from (utm_source, or the referring site) the first time we see it.
export function captureSource() {
  try {
    if (sessionStorage.getItem(SOURCE_KEY)) return;
    const utm = new URLSearchParams(window.location.search).get("utm_source");
    let src = utm?.slice(0, 40) ?? "";
    if (!src && document.referrer) {
      const host = new URL(document.referrer).hostname.replace(/^www\./, "");
      if (host && host !== window.location.hostname) src = host.slice(0, 40);
    }
    sessionStorage.setItem(SOURCE_KEY, src || "direct");
  } catch {
    /* ignore */
  }
}
