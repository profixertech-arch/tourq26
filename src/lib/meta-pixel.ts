"use client";

import { trackingAllowed } from "@/lib/consent";

/**
 * Meta Pixel. Every call no-ops when NEXT_PUBLIC_META_PIXEL_ID is unset or the visitor hasn't
 * consented, so call sites never need to branch. PageView fires on load (the pixel follows
 * client-side navigation itself); ViewContent/Lead/Contact are fired from call sites.
 */

type Fbq = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: Fbq;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() ?? "";

/** Meta's base snippet, typed. Loads the pixel once, if allowed. */
export function initMetaPixel(): void {
  if (!/^\d+$/.test(PIXEL_ID) || !trackingAllowed() || window.fbq) return;
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  } as Fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  window.fbq = fbq;
  window._fbq ??= fbq;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);
  fbq("init", PIXEL_ID);
  fbq("track", "PageView");
}

export function trackPixelEvent(eventName: string, params?: Record<string, unknown>): void {
  if (!trackingAllowed()) return;
  initMetaPixel();
  window.fbq?.("track", eventName, params);
}
