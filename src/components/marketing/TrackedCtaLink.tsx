import Link from "next/link";
import type { AnalyticsEvent } from "@/lib/analytics";

/** CTA link with a named event/id. <AnalyticsClickTracker /> reads the data attributes and sends it once. */
export default function TrackedCtaLink({
  href,
  event,
  ctaId,
  params,
  className,
  onClick,
  children,
}: {
  href: string;
  event: AnalyticsEvent;
  ctaId: string;
  /** Extra analytics params, e.g. `{ product: "torqos" }`. */
  params?: Record<string, unknown>;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={className}
      onClick={onClick}
      data-cta-event={event}
      data-cta-id={ctaId}
      data-cta-params={params ? JSON.stringify(params) : undefined}
    >
      {children}
    </Link>
  );
}
