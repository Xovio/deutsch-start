import { useEffect, useState } from 'react';

/** Public address of the app – used for sharing and copying the link. */
export const APP_URL = 'https://xovio.github.io/deutsch-start/';

/** True inside the Android app (Capacitor appends this to the user agent, see capacitor.config.json). */
export function isNativeApp(): boolean {
  return /DeutschStartApp/.test(navigator.userAgent);
}

function isStandalone(): boolean {
  return (
    isNativeApp() ||
    window.matchMedia?.('(display-mode: standalone)').matches === true ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

/**
 * True when the page runs inside a messenger's or social app's built-in browser
 * (Telegram, WhatsApp, Viber, Facebook, Instagram …). There, storage may be wiped
 * or separate from the real browser, and the app cannot be installed.
 * Heuristic only: a wrong guess just shows (or hides) a gentle hint.
 */
export function isInAppBrowser(): boolean {
  if (isStandalone()) return false;
  const ua = navigator.userAgent;
  if (/Telegram|WhatsApp|Viber|FBAN|FBAV|FB_IAB|Instagram|Line\/|MicroMessenger|Snapchat/i.test(ua)) return true;
  // Android WebView marks itself with "; wv)".
  if (/Android/.test(ua) && /; wv\)/.test(ua)) return true;
  // iOS WKWebView in apps: WebKit + Mobile, but no "Safari/" token and no other known browser.
  if (/iPhone|iPad|iPod/.test(ua) && /AppleWebKit/.test(ua) && !/Safari\//.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua)) return true;
  return false;
}

/** Whether localStorage actually keeps data (it can be disabled or full). */
export function storageWorks(): boolean {
  try {
    const k = 'deutsch-start-probe';
    localStorage.setItem(k, '1');
    const ok = localStorage.getItem(k) === '1';
    localStorage.removeItem(k);
    return ok;
  } catch {
    return false;
  }
}

/** True once a service worker controls the app, i.e. all files are cached for offline use. */
export function useOfflineReady(): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;
    let alive = true;
    // `ready` resolves when an active worker exists; with precaching that means the download finished.
    navigator.serviceWorker.ready.then(() => alive && setReady(true)).catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  return ready;
}

export type ShareResult = 'shared' | 'copied' | 'failed';

/**
 * Opens the system share sheet (Telegram, WhatsApp, mail …). Nothing goes through a server of ours.
 * Without share support the content is copied; `fallback` is what gets copied (defaults to the text).
 */
async function share(data: ShareData, fallback: string): Promise<ShareResult> {
  if (navigator.share) {
    try {
      await navigator.share(data);
      return 'shared';
    } catch (e) {
      // User closed the share sheet: nothing to report.
      if (e instanceof DOMException && e.name === 'AbortError') return 'shared';
    }
  }
  return (await copyText(fallback)) ? 'copied' : 'failed';
}

/** Shares the app link, or copies it as a fallback. */
export function shareApp(title: string, text: string): Promise<ShareResult> {
  return share({ title, text, url: APP_URL }, APP_URL);
}

/** Shares a plain text (can-do list, cheat sheet), or copies it as a fallback. */
export function shareText(title: string, text: string): Promise<ShareResult> {
  return share({ title, text }, text);
}

/** Copies text; falls back to a hidden textarea where the Clipboard API is blocked (common in in-app browsers). */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }
}
