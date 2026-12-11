---
name: anti-ai-slop-editorial
description: Editorial visual direction inspired by Kinfolk, MUJI Stories, The School of Life, and Kew Gardens, enforcing strict Anti-AI-Slop rules, warm tactile palettes, and generous whitespace.
---

# Anti-AI-Slop Editorial Design (`homdee-stories`)

Homdee Stories must feel like a printed botanical journal and quiet living room — never like a generic AI-generated SaaS landing page.

## 1. Visual North Star

- **References:** _Kinfolk_ (generous breathing room, calm editorial photography), _MUJI Stories_ (honest materials, quiet clarity), _The School of Life_ (approachable wisdom), _Kew Gardens_ (botanical credibility).
- **Emotional Tone:** Warm, unhurried, trustworthy, grounded, human.

## 2. Strict Anti-AI-Slop Prohibitions (NEVER DO THESE)

- **NO** stark pure white (`#FFFFFF`) paired with neon purple, electric blue, or cyan gradients.
- **NO** Glassmorphism (`backdrop-blur` frosted cards floating over loud gradients).
- **NO** floating 3D icons, glossy clay illustrations, or generic AI stock avatars.
- **NO** SaaS-style bento grids packed with badges, sparkles (`✨`), gradient pills, or fake metric counters ("10,000+ Happy Users!").
- **NO** intrusive pop-ups, exit-intent modals, newsletter walls, or chat bubbles that cover content on load.
- **NO** uncanny, overly glossy AI-generated imagery; prefer authentic natural-light editorial photography or subtle botanical line drawings.

## 3. Official Color Tokens (`src/styles/tokens.css`)

- **Canvas Background:** `#FAF8F5` (`--color-bg-canvas`) — warm off-white paper tone.
- **Card Surface (Elevated):** `#FFFFFF` (`--color-surface-primary`).
- **Card Surface (Tinted / Warm Stone):** `#F3EFE9` (`--color-surface-warm`).
- **Primary Ink:** `#2B2B2B` (`--color-text-primary`) — soft charcoal, never harsh `#000000`.
- **Secondary Ink:** `#595550` (`--color-text-secondary`).
- **Botanical Olive (Secondary Brand):** `#556B56` (`--color-olive`) / hover `#445745`.
- **Terracotta / Warm Wood (Accent):** `#A67C52` (`--color-terracotta`) / accessible text `#8A633C`.
- **Subtle Divider:** `#E5DFD6` (`--color-border-subtle`).

## 4. Editorial Grid & Tactile Craft

- **Whitespace is content:** Give sections generous vertical rhythm (`py-16` to `py-24`) and wide container padding.
- **Borders over shadows:** Prefer crisp `1px solid var(--color-border-subtle)` hairline borders and warm surface shifts (`#FAF8F5` → `#F3EFE9`) over heavy drop shadows.
- **Typography Hierarchy:**
  - Display & Section Headings: `Noto Serif Thai` with relaxed tracking and comfortable line-height (`1.35`–`1.45`).
  - Body & UI Controls: `IBM Plex Sans Thai` with clear weight contrast (`400` body, `500` UI, `600` emphasis).
- **Photography & Media:** Natural daylight, matte textures (linen, ceramic, botanical leaves, wood), subtle `rounded-lg` or `rounded-xl` corners, consistent aspect ratios (`4/3`, `3/2`, `16/9`).
