import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { buildCsp } from "@/lib/csp";
import { linkClickEvent } from "@/lib/analytics";
import { auditLeadSchema } from "@/lib/business-systems/schema";
import { hasCampaignParams, parseAttribution } from "@/lib/utm";

describe("CSP allows Google Analytics on public pages only", () => {
  const pub = buildCsp({ isDev: false });
  it("allows the gtag loader and GA4 collection endpoints", () => {
    expect(pub).toMatch(/script-src[^;]*https:\/\/www\.googletagmanager\.com/);
    expect(pub).toMatch(/connect-src[^;]*https:\/\/\*\.google-analytics\.com/);
    // Covers analytics.google.com itself, which `*.analytics.google.com` does not match.
    expect(pub).toMatch(/connect-src[^;]*https:\/\/\*\.google\.com/);
  });
  it("keeps the strict nonce policy for admin free of third-party script origins", () => {
    const admin = buildCsp({ isDev: false, nonce: "abc" });
    expect(admin).not.toContain("googletagmanager.com/");
    expect(admin).toMatch(/script-src[^;]*'strict-dynamic'/);
  });
});

const GA_ID = "G-TEST12345";

describe("consent-gated GA4", () => {
  const appended: string[] = [];
  const stubBrowser = ({ consent, path = "/", search = "", host = "torqstudio.com", landingPage }: {
    consent?: string; path?: string; search?: string; host?: string; landingPage?: string;
  }) => {
    vi.stubGlobal("window", {
      location: { pathname: path, search, hostname: host, origin: `https://${host}` },
      localStorage: { getItem: () => consent ?? null },
      sessionStorage: { getItem: () => (landingPage ? JSON.stringify({ landingPage }) : null) },
    });
    vi.stubGlobal("document", { createElement: () => ({}), head: { appendChild: (s: { src: string }) => appended.push(s.src) } });
  };
  /** gtag calls so far, as plain arrays. */
  const calls = () => ((window.dataLayer ?? []) as ArrayLike<unknown>[]).map((c) => Array.from(c));

  beforeEach(() => {
    vi.resetModules();
    appended.length = 0;
    vi.stubEnv("NEXT_PUBLIC_GA_MEASUREMENT_ID", GA_ID);
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("loads nothing and records nothing without consent, on /admin, on preview hosts, or for a non-GA4 ID", async () => {
    const cases = [
      () => stubBrowser({}),
      () => stubBrowser({ consent: "denied" }),
      () => stubBrowser({ consent: "granted", path: "/admin/leads" }),
      () => stubBrowser({ consent: "granted", host: "localhost" }),
      () => stubBrowser({ consent: "granted", host: "tourq26-git-x.vercel.app" }),
      () => {
        vi.stubEnv("NEXT_PUBLIC_GA_MEASUREMENT_ID", "GTM-ABC123");
        stubBrowser({ consent: "granted" });
      },
    ];
    for (const setup of cases) {
      vi.resetModules();
      setup();
      const { track } = await import("@/lib/analytics");
      track("cta_click");
      expect(window.dataLayer).toBeUndefined();
      expect(appended).toEqual([]);
    }
  });

  it("configures GA before the first event, so early events aren't lost, and loads the script once", async () => {
    stubBrowser({ consent: "granted" });
    const { track } = await import("@/lib/analytics");
    track("torqos_view");
    track("cta_click", { cta_id: "hero" });
    expect(calls().map((c) => c.slice(0, 2))).toEqual([
      ["consent", "default"],
      ["consent", "update"],
      ["js", expect.any(Date)],
      ["config", GA_ID],
      ["event", "torqos_view"],
      ["event", "cta_click"],
    ]);
    expect(calls().at(-1)).toEqual(["event", "cta_click", { cta_id: "hero" }]);
    expect(appended).toEqual([`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`]);
  });

  it("restores the campaign when consent comes after leaving the landing page", async () => {
    const landingPage = "/?utm_source=google&gclid=abc";
    stubBrowser({ path: "/services", landingPage });
    const { setConsent } = await import("@/lib/consent");
    const { initGoogleAnalytics } = await import("@/lib/analytics");
    setConsent("granted");
    initGoogleAnalytics();
    expect(calls().slice(-2)).toEqual([
      ["config", GA_ID, { send_page_view: false }],
      ["event", "page_view", { page_location: "https://torqstudio.com/services?utm_source=google&gclid=abc" }],
    ]);

    // A later full page load must not replay the campaign.
    vi.resetModules();
    stubBrowser({ consent: "granted", path: "/about", landingPage });
    (await import("@/lib/analytics")).initGoogleAnalytics();
    expect(calls().at(-1)).toEqual(["config", GA_ID, {}]);
  });

  it("sends a lead as generate_lead", async () => {
    stubBrowser({ consent: "granted" });
    const { trackLead } = await import("@/lib/analytics");
    trackLead({ form: "contact", method: "email" });
    expect(calls().at(-1)).toEqual(["event", "generate_lead", { form: "contact", method: "email" }]);
  });
});

describe("linkClickEvent()", () => {
  it("classifies contact links and calls to action, and ignores ordinary links", () => {
    expect(linkClickEvent("https://api.whatsapp.com/send?phone=1")).toBe("whatsapp_click");
    expect(linkClickEvent("mailto:a@b.co")).toBe("email_click");
    expect(linkClickEvent("tel:+911")).toBe("phone_click");
    expect(linkClickEvent("/contact?category=blog")).toBe("cta_click");
    expect(linkClickEvent("/business-systems/audit")).toBe("cta_click");
    expect(linkClickEvent("/services", { isButton: true })).toBe("cta_click");
    expect(linkClickEvent("/contact", { ctaEvent: "booking_click" })).toBe("booking_click");
    expect(linkClickEvent("/services")).toBeNull();
    expect(linkClickEvent("/contact-lenses")).toBeNull();
    expect(linkClickEvent("https://example.com", { isButton: true })).toBeNull();
  });
});

describe("lead attribution", () => {
  const at = (search: string, referrer = "") => {
    const { utmSource, utmMedium } = parseAttribution({ pathname: "/", search, hostname: "torqstudio.com" }, referrer);
    return [utmSource, utmMedium];
  };
  it("prefers UTMs, then ad-click IDs, then the referrer", () => {
    expect(at("?utm_source=linkedin&utm_medium=social&gclid=x", "https://www.google.com/")).toEqual(["linkedin", "social"]);
    expect(at("?gclid=x", "https://www.google.com/")).toEqual(["google", "cpc"]);
    expect(at("", "https://www.google.co.in/")).toEqual(["google.co.in", "organic"]);
    expect(at("", "https://chatgpt.com/")).toEqual(["chatgpt.com", "referral"]);
    expect(at("", "https://gemini.google.com/")).toEqual(["gemini.google.com", "referral"]);
    expect(at("", "https://www.torqstudio.com/x")).toEqual([undefined, undefined]);
    expect(at("")).toEqual([undefined, undefined]);
  });
  it("recognises click IDs as campaigns", () => {
    expect(hasCampaignParams("?gclid=x")).toBe(true);
    expect(hasCampaignParams("?category=blog&utm_source=")).toBe(false);
  });
  it("never rejects an audit lead over a long ad URL", () => {
    const landingPage = auditLeadSchema.shape.landingPage.parse(`/?fbclid=${"x".repeat(3000)}`);
    expect(landingPage).toHaveLength(1000);
  });
});
