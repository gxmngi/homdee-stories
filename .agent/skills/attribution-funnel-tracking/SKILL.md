---
name: attribution-funnel-tracking
description: Privacy-respecting attribution and funnel tracking for UTM parameters and Content IDs (e.g., TT-C01, FB-C01, WS01) passed cleanly to LINE OA links, Scent Quiz, and Workshop registration.
---

# Attribution & Funnel Tracking (`homdee-stories`)

Homdee Stories converts readers gently from educational content to **LINE OA**, **Scent Quiz**, and **"Discover Your Scent" Workshop** registration. We must preserve attribution context cleanly without invasive third-party trackers.

## 1. Tracked Parameters

Defined in `src/lib/attribution.ts`:

- `utm_source` (e.g., `tiktok`, `facebook`, `line`, `organic`)
- `utm_medium` (e.g., `short_video`, `social`, `article`, `qr`)
- `utm_campaign` (e.g., `discover_your_scent_q4`)
- `utm_content` (e.g., `TT-C01`, `FB-C01`, `WS01`, `ART-SK01`)
- `cid` / `content_id` — shorthand alias for Content ID (normalized into `contentId`).

## 2. Capture & Persistence Rules

- On initial landing (client-side), read query parameters from `window.location.search`.
- Store first-touch and latest-touch attribution in `sessionStorage` (`homdee:attribution`) so navigation between articles → quiz → workshop does not lose the visitor's source.
- Never store personally identifiable information (PII) in attribution storage.
- Do not set advertising or cross-site tracking cookies.

## 3. Outbound & Funnel Propagation

- **LINE OA Links:** Use `buildLineOaUrl(baseUrl, attribution, extraContext)` to append safe attribution query params or pre-filled reference code (e.g., `[Ref: TT-C01]`) when appropriate.
- **Workshop Registration Form:** Include hidden/read-only attribution fields (`utm_source`, `utm_medium`, `utm_campaign`, `content_id`) in the submission payload so the team knows which article or video inspired the registration.
- **Scent Quiz:** Pass `contentId` and UTM context into the quiz result summary and subsequent LINE OA / Workshop CTA links.
- **Article CTAs:** Allow each article's frontmatter `contentId` (e.g., `ART-SK01`) to act as fallback `contentId` when the visitor arrived organically without a `cid` parameter.
