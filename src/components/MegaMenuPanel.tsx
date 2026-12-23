"use client";

import { useState, type KeyboardEvent } from "react";
import Link from "next/link";
import type { NavGroup } from "@/lib/nav-groups";

/**
 * Full-width header menu: categories down the left, the chosen category's links on the right.
 * Every category stays in the HTML (only hidden), so crawlers see all the links.
 */
export default function MegaMenuPanel({
  id,
  label,
  href,
  groups,
  isActive,
}: {
  id: string;
  label: string;
  href: string;
  groups: NavGroup[];
  isActive: (href: string) => boolean;
}) {
  const [selected, setSelected] = useState(0);
  const current = Math.min(selected, groups.length - 1);

  // Tabs pattern: arrows move between categories, Tab moves on into the links.
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (current + step + groups.length) % groups.length;
    setSelected(next);
    e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  };

  return (
    <div
      className="flex max-h-[calc(100dvh-8rem)] flex-col overflow-hidden rounded-[var(--radius-lg)] border shadow-[0_24px_60px_-20px_rgba(0,0,0,0.35)]"
      style={{ backgroundColor: "var(--app-surface)", borderColor: "rgba(0,0,0,0.08)", color: "var(--app-fg)" }}
    >
      <div className="h-[2px] shrink-0" style={{ backgroundImage: "var(--brand-gradient)" }} />
      <div className="grid min-h-0 grid-cols-[240px_1fr] overflow-y-auto">
        <div
          role="tablist"
          aria-orientation="vertical"
          aria-label={`${label} categories`}
          onKeyDown={onKeyDown}
          className="flex flex-col gap-0.5 border-r border-black/[0.06] bg-[var(--app-muted)] p-3"
        >
          {groups.map((group, i) => (
            <button
              key={group.title}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-selected={i === current}
              aria-controls={`${id}-panel-${i}`}
              tabIndex={i === current ? 0 : -1}
              onMouseEnter={() => setSelected(i)}
              onClick={() => setSelected(i)}
              className={`flex items-center justify-between gap-2 rounded-[var(--radius-md)] px-3 py-2.5 text-left text-[13.5px] font-medium transition-colors ${
                i === current
                  ? "bg-[var(--app-surface)] text-[var(--app-fg)] shadow-sm"
                  : "text-[var(--app-muted-fg)] hover:text-[var(--app-fg)]"
              }`}
            >
              {group.title}
              <span className="text-[11px] tabular-nums opacity-60">{group.items.length}</span>
            </button>
          ))}
        </div>

        <div className="min-h-[300px] p-5">
          {groups.map((group, i) => (
            <div
              key={group.title}
              role="tabpanel"
              id={`${id}-panel-${i}`}
              aria-labelledby={`${id}-tab-${i}`}
              hidden={i !== current}
            >
              <p className="mono-eyebrow px-3 pb-3 text-[var(--app-muted-fg)]">{group.title}</p>
              <ul className="grid grid-cols-2 gap-x-3 gap-y-0.5 xl:grid-cols-3">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={`block rounded-[var(--radius-md)] px-3 py-2 text-[14px] leading-snug transition-colors hover:bg-[var(--app-muted)] hover:text-[var(--app-fg)] focus-visible:bg-[var(--app-muted)] ${
                        isActive(item.href)
                          ? "bg-[var(--app-muted)] text-[var(--app-fg)]"
                          : "text-[var(--app-muted-fg)]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="flex shrink-0 items-center justify-between gap-4 border-t border-black/[0.06] px-6 py-3.5">
        <Link href={href} className="mono-button text-[12px] hover:underline">
          View all {label} →
        </Link>
        <div className="flex items-center gap-5 text-[13px]">
          <Link href="/pricing" className="text-[var(--app-muted-fg)] hover:text-[var(--app-fg)]">
            Pricing
          </Link>
          <Link href="/contact" className="font-medium hover:underline">
            Not sure what you need? Talk to us
          </Link>
        </div>
      </div>
    </div>
  );
}
