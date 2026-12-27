"use client";

import { useSyncExternalStore } from "react";

/**
 * Visitor choice for optional analytics/advertising tags. Nothing from Google or Meta is requested,
 * and no event is recorded, until this is "granted" — which is what /privacy promises.
 */
export type Consent = "granted" | "denied" | "unset";

const STORAGE_KEY = "torq_consent:v1";

let memory: Consent | null = null; // fallback when storage is blocked
let settingsOpen = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => void listeners.delete(l);
};

export function getConsent(): Consent {
  if (typeof window === "undefined") return "unset";
  if (memory) return memory;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw === "granted" || raw === "denied" ? raw : "unset";
  } catch {
    return "unset";
  }
}

export function setConsent(next: "granted" | "denied"): void {
  const previous = getConsent();
  memory = next;
  settingsOpen = false;
  let saved = true;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    saved = false;
  }
  if (previous === "granted" && next === "denied") {
    clearTrackingCookies();
    // Tags already running can't be unloaded; a reload is the only clean stop.
    if (saved) window.location.reload();
  }
  emit();
}

/** Removes GA (`_ga*`) and Meta (`_fbp`/`_fbc`) cookies from this host and its parent domains. */
function clearTrackingCookies(): void {
  const labels = window.location.hostname.split(".");
  const domains = ["", ...labels.map((_, i) => `; domain=.${labels.slice(i).join(".")}`)];
  for (const pair of document.cookie.split(";")) {
    const name = pair.split("=")[0].trim();
    if (!/^(_ga|_fbp$|_fbc$)/.test(name)) continue;
    for (const domain of domains) document.cookie = `${name}=; max-age=0; path=/${domain}`;
  }
}

export function openConsentSettings(): void {
  settingsOpen = true;
  emit();
}

/** "unset" while server-rendering/hydrating, then the stored choice. */
export function useConsent(): Consent {
  return useSyncExternalStore(subscribe, getConsent, () => "unset");
}

/** True when the visitor still has to choose, or reopened the choice from the footer. */
export function useConsentPromptOpen(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => trackingConfigured() && (settingsOpen || getConsent() === "unset"),
    () => false,
  );
}

export function useTrackingConfigured(): boolean {
  return useSyncExternalStore(subscribe, trackingConfigured, () => false);
}

/**
 * Whether this deployment has a tag to run at all. Local and Vercel preview hosts are excluded so
 * they can't pollute production reports; NEXT_PUBLIC_ANALYTICS_DEBUG=1 overrides that for testing
 * (hits then carry debug_mode and show in GA4 DebugView).
 */
export function trackingConfigured(): boolean {
  if (typeof window === "undefined") return false;
  if (!process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && !process.env.NEXT_PUBLIC_META_PIXEL_ID) return false;
  if (process.env.NEXT_PUBLIC_ANALYTICS_DEBUG === "1") return true;
  if (process.env.NODE_ENV === "development") return false;
  return !/^(localhost|127\.0\.0\.1|\[::1\])$|\.local$|\.vercel\.app$/.test(window.location.hostname);
}

/** True when consent was given during this page's lifetime, rather than on an earlier page load. */
export function consentJustGranted(): boolean {
  return memory === "granted";
}

/** The single gate every tag and event goes through. */
export function trackingAllowed(): boolean {
  return trackingConfigured() && getConsent() === "granted" && !/^\/admin(\/|$)/.test(window.location.pathname);
}
