/**
 * Privacy-respecting Attribution & Funnel Tracking Helper
 * Preserves UTM params and Content IDs (e.g., TT-C01, FB-C01, WS01) in sessionStorage
 * and propagates them to LINE OA, Scent Quiz, and Workshop registration flows.
 */

export interface AttributionContext {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  contentId?: string;
  landingPath?: string;
  capturedAt?: string;
}

const STORAGE_KEY = "homdee:attribution";

const SAFE_TOKEN_PATTERN = /^[A-Za-z0-9._-]{1,64}$/;

function sanitizeParam(value: string | null | undefined): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  if (!SAFE_TOKEN_PATTERN.test(trimmed)) return undefined;
  return trimmed;
}

export function extractAttributionFromSearch(
  search: string,
  pathname?: string
): AttributionContext {
  const params = new URLSearchParams(search);
  const utm_source = sanitizeParam(params.get("utm_source"));
  const utm_medium = sanitizeParam(params.get("utm_medium"));
  const utm_campaign = sanitizeParam(params.get("utm_campaign"));
  const utm_content = sanitizeParam(params.get("utm_content"));
  const contentId =
    sanitizeParam(params.get("cid")) ??
    sanitizeParam(params.get("content_id")) ??
    utm_content;

  const ctx: AttributionContext = {};
  if (utm_source) ctx.utm_source = utm_source;
  if (utm_medium) ctx.utm_medium = utm_medium;
  if (utm_campaign) ctx.utm_campaign = utm_campaign;
  if (utm_content) ctx.utm_content = utm_content;
  if (contentId) ctx.contentId = contentId;
  if (pathname) ctx.landingPath = pathname;

  return ctx;
}

export function readStoredAttribution(): AttributionContext {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as AttributionContext;
  } catch {
    return {};
  }
}

export function persistAttribution(incoming: AttributionContext): AttributionContext {
  if (typeof window === "undefined") return incoming;
  const existing = readStoredAttribution();
  const hasIncomingTracking = Boolean(
    incoming.utm_source ||
      incoming.utm_medium ||
      incoming.utm_campaign ||
      incoming.utm_content ||
      incoming.contentId
  );

  const merged: AttributionContext = hasIncomingTracking
    ? {
        ...existing,
        ...incoming,
        capturedAt: new Date().toISOString(),
      }
    : existing;

  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
  return merged;
}

export function buildLineOaUrl(
  baseLineUrl: string,
  attribution: AttributionContext,
  fallbackContentId?: string,
  prefillMessage?: string
): string {
  try {
    const url = new URL(baseLineUrl);
    const effectiveContentId = attribution.contentId ?? fallbackContentId;
    if (attribution.utm_source) url.searchParams.set("utm_source", attribution.utm_source);
    if (attribution.utm_medium) url.searchParams.set("utm_medium", attribution.utm_medium);
    if (attribution.utm_campaign) url.searchParams.set("utm_campaign", attribution.utm_campaign);
    if (effectiveContentId) url.searchParams.set("cid", effectiveContentId);

    if (prefillMessage) {
      const refParts = [
        effectiveContentId ? `Ref:${effectiveContentId}` : null,
        attribution.utm_source ? `Src:${attribution.utm_source}` : null,
      ].filter(Boolean);
      const suffix = refParts.length > 0 ? ` [${refParts.join(" | ")}]` : "";
      url.searchParams.set("text", `${prefillMessage}${suffix}`);
    }

    return url.toString();
  } catch {
    return baseLineUrl;
  }
}
