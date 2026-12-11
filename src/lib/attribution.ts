const ATTRIBUTION_KEY = "evogrow_attribution_v1";

export interface LeadAttribution {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  referrer?: string;
}

/**
 * Captures UTM parameters and external referrer once per session so channel attribution
 * survives client-side navigation to /contact.
 */
export function captureAttribution(search: string): void {
  if (typeof window === "undefined") return;

  try {
    const params = new URLSearchParams(search);
    const utmSource = params.get("utm_source")?.trim() || undefined;
    const utmMedium = params.get("utm_medium")?.trim() || undefined;
    const utmCampaign = params.get("utm_campaign")?.trim() || undefined;

    const existingRaw = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    const existing: LeadAttribution = existingRaw ? JSON.parse(existingRaw) : {};

    let referrer = existing.referrer;
    if (!referrer && typeof document !== "undefined" && document.referrer) {
      try {
        const refUrl = new URL(document.referrer);
        if (refUrl.origin !== window.location.origin) {
          referrer = refUrl.hostname;
        }
      } catch {
        // Ignore malformed referrer
      }
    }

    const updated: LeadAttribution = {
      utmSource: utmSource || existing.utmSource,
      utmMedium: utmMedium || existing.utmMedium,
      utmCampaign: utmCampaign || existing.utmCampaign,
      referrer,
    };

    if (
      updated.utmSource ||
      updated.utmMedium ||
      updated.utmCampaign ||
      updated.referrer
    ) {
      window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(updated));
    }
  } catch {
    // Ignore storage errors in restricted environments
  }
}

export function getAttribution(): LeadAttribution {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    return raw ? (JSON.parse(raw) as LeadAttribution) : {};
  } catch {
    return {};
  }
}
