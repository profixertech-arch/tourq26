"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";
import { trackPixelEvent } from "@/lib/meta-pixel";

/** Fires once per landing on /torqos: view event + Pixel ViewContent. */
export default function TorqosAnalytics() {
  useEffect(() => {
    track("torqos_view");
    trackPixelEvent("ViewContent", { content_name: "torqos_landing" });
  }, []);

  return null;
}
