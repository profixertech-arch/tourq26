"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useConsent } from "@/lib/consent";
import { initMetaPixel } from "@/lib/meta-pixel";

/**
 * Starts the Meta Pixel once the visitor consents. Inert until NEXT_PUBLIC_META_PIXEL_ID is set, and
 * never on /admin. There is no <noscript> image on purpose: it would fire without consent.
 */
export default function MetaPixel() {
  const pathname = usePathname();
  const consent = useConsent();
  useEffect(() => initMetaPixel(), [pathname, consent]);
  return null;
}
