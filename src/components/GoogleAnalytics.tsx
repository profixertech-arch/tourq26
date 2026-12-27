"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { initGoogleAnalytics } from "@/lib/analytics";
import { useConsent } from "@/lib/consent";

/**
 * Starts Google Analytics 4 once the visitor consents. Inert until NEXT_PUBLIC_GA_MEASUREMENT_ID is a
 * valid `G-…` ID (inlined at build time: set it on the host and redeploy). Setup lives in
 * src/lib/analytics.ts; the origins it needs are allow-listed in src/lib/csp.ts.
 */
export default function GoogleAnalytics() {
  const pathname = usePathname();
  const consent = useConsent();

  useEffect(() => {
    // Google's documented kill switch: covers client-side navigation into /admin after gtag has loaded.
    const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
    if (id) (window as unknown as Record<string, boolean>)[`ga-disable-${id}`] = Boolean(pathname?.startsWith("/admin"));
    initGoogleAnalytics();
  }, [pathname, consent]);

  return null;
}
