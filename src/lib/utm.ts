"use client";

/**
 * Site-wide campaign attribution for lead records. Captured on page load and kept in sessionStorage,
 * so any lead form can attach it whichever page the visitor converts on. The most recent campaign
 * landing in the session wins (as in GA4); untagged page loads never overwrite it.
 */

const STORAGE_KEY = "torq_utm";
const CAMPAIGN_PARAMS = /^(utm_\w+|gclid|gbraid|wbraid|dclid|msclkid|fbclid)$/;
const SEARCH_ENGINES = /(^|\.)(google|bing|yahoo|duckduckgo|ecosia|yandex|baidu)\./;

export type StoredUtm = {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  landingPage?: string;
};

export function hasCampaignParams(search: string): boolean {
  return [...new URLSearchParams(search)].some(([key, value]) => CAMPAIGN_PARAMS.test(key) && Boolean(value));
}

/** Source/medium for visits without UTMs: ad-click IDs first, then the external referrer. */
function inferSource(params: URLSearchParams, referrer: string, host: string): Pick<StoredUtm, "utmSource" | "utmMedium"> {
  if (["gclid", "gbraid", "wbraid"].some((k) => params.get(k))) return { utmSource: "google", utmMedium: "cpc" };
  if (params.get("msclkid")) return { utmSource: "bing", utmMedium: "cpc" };
  let from = "";
  try {
    from = new URL(referrer).hostname.replace(/^www\./, "");
  } catch {
    /* no referrer: direct */
  }
  if (!from || from === host.replace(/^www\./, "")) return {};
  // gemini.google.com, mail.google.com etc. are referrals, not search.
  const isSearch = SEARCH_ENGINES.test(from) && !/^(gemini|mail|docs|meet|calendar|copilot)\./.test(from);
  return { utmSource: from, utmMedium: isSearch ? "organic" : "referral" };
}

export function parseAttribution(url: { pathname: string; search: string; hostname: string }, referrer: string): StoredUtm {
  const params = new URLSearchParams(url.search);
  const get = (key: string) => params.get(key) || undefined;
  const tagged = Boolean(get("utm_source"));
  return {
    ...(tagged ? {} : inferSource(params, referrer, url.hostname)),
    ...(tagged ? { utmSource: get("utm_source") } : {}),
    ...(get("utm_medium") ? { utmMedium: get("utm_medium") } : {}),
    utmCampaign: get("utm_campaign"),
    utmTerm: get("utm_term"),
    utmContent: get("utm_content"),
    landingPage: `${url.pathname}${url.search}`,
  };
}

/** Call once per page load (from <UtmCapture /> in the root layout). */
export function captureUtmParams(): void {
  if (typeof window === "undefined") return;
  if (!hasCampaignParams(window.location.search) && readStoredUtmParams()) return;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(parseAttribution(window.location, document.referrer)));
  } catch {
    /* storage unavailable (private mode): leads are saved without attribution */
  }
}

export function readStoredUtmParams(): StoredUtm | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredUtm) : null;
  } catch {
    return null;
  }
}
