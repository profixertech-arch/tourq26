"use client";

import { consentJustGranted, trackingAllowed } from "@/lib/consent";
import { trackPixelEvent } from "@/lib/meta-pixel";
import { hasCampaignParams, readStoredUtmParams } from "@/lib/utm";

/**
 * GA4 event dispatch. Events are sent only once the visitor has consented (src/lib/consent.ts) and
 * are dropped otherwise — never queued for later. `track()` sets gtag up on demand, so an event fired
 * from a component's mount effect can't be lost to script-loading order.
 *
 * `page_view` is deliberately absent: the config call sends the first one and Enhanced Measurement
 * ("page changes based on browser history events") the rest; a manual one would double-count.
 *
 * Never put personal data (name, email, phone, message text) in params. The full event reference,
 * including which params need registering as custom dimensions, is docs/ANALYTICS.md.
 */
export const ANALYTICS_EVENTS = [
  "business_systems_view",
  "torqos_view",
  "cta_click",
  "audit_form_start",
  // "Visitor reached step N", each at most once per form load.
  "audit_form_step_1",
  "audit_form_step_2",
  "audit_form_step_3",
  "audit_form_step_4",
  "audit_form_step_5",
  "audit_form_step_6",
  "audit_form_step_7",
  "audit_form_complete",
  // GA4 recommended event; the site's primary conversion. Send it through trackLead().
  "generate_lead",
  "lead_popup_view",
  "lead_popup_dismiss",
  "whatsapp_click",
  "email_click",
  "phone_click",
  "booking_click",
  "video_demo_play",
  "chat_open",
  "chat_message_sent",
] as const;

export type AnalyticsEvent = (typeof ANALYTICS_EVENTS)[number];

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? "";
const GA_ENABLED = /^G-[A-Z0-9]+$/.test(GA_ID);
let started = false;

/** Loads and configures gtag.js once, if allowed. Safe to call repeatedly. */
export function initGoogleAnalytics(): void {
  if (started || !GA_ENABLED || !trackingAllowed()) return;
  started = true;

  window.dataLayer = window.dataLayer ?? [];
  // gtag.js only understands the raw `arguments` object, not an array.
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };

  const signals = ["ad_storage", "ad_user_data", "ad_personalization", "analytics_storage"];
  const all = (value: string) => Object.fromEntries(signals.map((s) => [s, value]));
  window.gtag("consent", "default", all("denied"));
  window.gtag("consent", "update", all("granted"));
  window.gtag("js", new Date());

  const debug = process.env.NEXT_PUBLIC_ANALYTICS_DEBUG === "1" ? { debug_mode: true } : {};
  const landing = landingPageLocation();
  if (landing) {
    // Set on this one hit rather than in config, where it would stick to every later page view.
    window.gtag("config", GA_ID, { ...debug, send_page_view: false });
    window.gtag("event", "page_view", { page_location: landing });
  } else {
    window.gtag("config", GA_ID, debug);
  }

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

/**
 * A visitor may land on `/?utm_source=…&gclid=…`, browse, and only then accept. By that point the
 * campaign has gone from the address bar, so give GA the current page with the landing query restored.
 */
function landingPageLocation(): string | undefined {
  if (!consentJustGranted() || hasCampaignParams(window.location.search)) return undefined;
  const query = readStoredUtmParams()?.landingPage?.split("?")[1];
  if (!query || !hasCampaignParams(query)) return undefined;
  return `${window.location.origin}${window.location.pathname}?${query}`;
}

export function track(event: AnalyticsEvent, params: Record<string, unknown> = {}): void {
  if (!GA_ENABLED || !trackingAllowed()) return;
  initGoogleAnalytics();
  window.gtag?.("event", event, params);
}

/** A lead on any form, for GA4 and Meta alike. `method: "whatsapp"` means the chat was opened, not that a message was sent. */
export function trackLead(params: { form: "contact" | "popup" | "audit"; method: "email" | "whatsapp" | "form" } & Record<string, unknown>): void {
  track("generate_lead", params);
  trackPixelEvent("Lead", { content_name: params.form });
}

const CTA_PATH = /^\/(contact|business-systems\/audit)\/?(?:[?#]|$)/;

/** Which event, if any, a click on a link should send. An explicit `data-cta-event` always wins. */
export function linkClickEvent(href: string, opts: { ctaEvent?: string; isButton?: boolean } = {}): AnalyticsEvent | null {
  if (opts.ctaEvent) return ANALYTICS_EVENTS.find((e) => e === opts.ctaEvent) ?? null;
  if (/^https?:\/\/(api\.whatsapp\.com|wa\.me)\//i.test(href)) return "whatsapp_click";
  if (/^mailto:/i.test(href)) return "email_click";
  if (/^tel:/i.test(href)) return "phone_click";
  if (CTA_PATH.test(href)) return "cta_click";
  return opts.isButton && href.startsWith("/") ? "cta_click" : null;
}
