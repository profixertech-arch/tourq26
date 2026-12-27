"use client";

import { useEffect } from "react";
import { linkClickEvent, track } from "@/lib/analytics";

/** Where on the page a link sits: header, footer, the nearest section's id, or "body". */
function linkLocation(a: Element): string {
  const region = a.closest("header, footer, section[id]");
  return region ? region.id || region.tagName.toLowerCase() : "body";
}

/**
 * One delegated click listener that turns contact links and calls to action into GA4 events, so
 * server-rendered links need no per-link wiring. Add `data-cta-id` to name a link, or use
 * <TrackedCtaLink> to choose the event. Only the link type, position, label and internal path are
 * sent — never the phone number, email address or message text in a contact URL.
 */
export default function AnalyticsClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.<HTMLElement>("a[href]");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const { ctaEvent, ctaId, ctaParams } = a.dataset;
      const event = linkClickEvent(href, { ctaEvent, isButton: a.classList.contains("btn-base") });
      if (!event) return;
      track(event, {
        page_path: window.location.pathname,
        cta_location: linkLocation(a),
        ...(ctaId ? { cta_id: ctaId } : {}),
        ...(href.startsWith("/")
          ? {
              link_path: href.split(/[?#]/)[0],
              link_text: (a.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 100),
            }
          : {}),
        ...(ctaParams ? (JSON.parse(ctaParams) as Record<string, unknown>) : {}),
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
