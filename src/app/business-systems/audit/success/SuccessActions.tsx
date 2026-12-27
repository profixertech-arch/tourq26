"use client";

import TrackedCtaLink from "@/components/marketing/TrackedCtaLink";
import { trackPixelEvent } from "@/lib/meta-pixel";

export default function SuccessActions({ whatsappUrl }: { whatsappUrl: string }) {
  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
      {whatsappUrl ? (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-base btn-outline"
        >
          Chat on WhatsApp
        </a>
      ) : null}
      <TrackedCtaLink
        href="/contact"
        event="booking_click"
        ctaId="audit-success"
        // "Schedule" would tell Meta a meeting was booked; this only opens the contact page.
        onClick={() => trackPixelEvent("Contact")}
        className="btn-base btn-primary"
      >
        Book a Call
      </TrackedCtaLink>
    </div>
  );
}
