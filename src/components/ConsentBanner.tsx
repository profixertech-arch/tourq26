"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { openConsentSettings, setConsent, useConsentPromptOpen, useTrackingConfigured } from "@/lib/consent";

/** Asks before any analytics/advertising tag loads. Accept and decline carry equal weight by design. */
export default function ConsentBanner() {
  const open = useConsentPromptOpen();
  const pathname = usePathname();
  if (!open || pathname?.startsWith("/admin")) return null;

  return (
    <section
      aria-label="Cookie consent"
      className="fixed inset-x-3 bottom-3 z-[60] rounded-2xl border border-hairline bg-background p-5 shadow-2xl sm:right-24 sm:flex sm:max-w-4xl sm:items-center sm:gap-6 sm:px-5 sm:py-3.5"
    >
      <p className="text-sm leading-relaxed text-foreground">
        We&apos;d like to use optional cookies to see how the site is used and which ads bring visitors here. Nothing loads
        unless you accept.{" "}
        <Link href="/privacy" className="underline underline-offset-4">
          Privacy policy
        </Link>
      </p>
      <div className="mt-4 grid shrink-0 grid-cols-2 gap-2 sm:mt-0">
        <button type="button" onClick={() => setConsent("denied")} className="btn-base btn-outline w-full">
          Decline
        </button>
        <button type="button" onClick={() => setConsent("granted")} className="btn-base btn-outline w-full">
          Accept
        </button>
      </div>
    </section>
  );
}

/** Footer control to change the choice later. Hidden where no tag is configured. */
export function CookieSettingsButton({ className }: { className?: string }) {
  if (!useTrackingConfigured()) return null;
  return (
    <button type="button" onClick={openConsentSettings} className={className}>
      Cookie settings
    </button>
  );
}
