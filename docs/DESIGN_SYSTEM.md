# Design System — หอมดี มีเรื่องเล่า (Homdee Stories)

## 1. Visual Direction

**Warm Editorial + Universal Design** inspired by _Kinfolk_, _MUJI Stories_, _The School of Life_, and _Kew Gardens_. Designed to feel calm, tactile, and welcoming for readers of all ages — from children to older adults.

## 2. Anti-AI-Slop Rules

- No stark `#FFFFFF` with neon purple/blue gradients.
- No Glassmorphism (`backdrop-blur` frosted cards over loud gradients).
- No floating 3D icons or generic SaaS bento grids.
- No intrusive pop-ups on page load.
- No uncanny AI-generated stock imagery.

## 3. Color Tokens (`src/styles/tokens.css`)

| Token                     | Hex       | Usage                                                 |
| :------------------------ | :-------- | :---------------------------------------------------- |
| `--color-bg-canvas`       | `#FAF8F5` | Primary warm paper page background                    |
| `--color-surface-primary` | `#FFFFFF` | Elevated editorial cards                              |
| `--color-surface-warm`    | `#F3EFE9` | Tinted sections, callout boxes, safety notes          |
| `--color-text-primary`    | `#2B2B2B` | Main body copy & headings (AAA contrast on `#FAF8F5`) |
| `--color-text-secondary`  | `#595550` | Captions, metadata, reading time                      |
| `--color-olive`           | `#556B56` | Secondary brand color, links, focus ring              |
| `--color-terracotta`      | `#A67C52` | Warm wood/clay editorial accent                       |
| `--color-border-subtle`   | `#E5DFD6` | Hairline editorial dividers                           |

## 4. Typography & Global Font Scaling

- **Headings (`--font-serif-thai`):** `Noto Serif Thai` (weights 400, 500, 600, 700)
- **Body (`--font-sans-thai`):** `IBM Plex Sans Thai` (weights 400, 500, 600)
- **Base Body Size:** `18px` (`1.125rem`) at `normal` scale, `line-height: 1.78`.
- **Global Scale Modes (`ก / ก+ / ก++`):**
  - `normal`: `1` (18px base)
  - `large`: `1.15` (~20.7px base)
  - `xlarge`: `1.3` (~23.4px base)

## 5. Universal Accessibility Standards

- Minimum touch target: **48×48px** (`min-h-12 min-w-12`) for all interactive controls.
- Contrast: **≥ 7:1 (AAA)** for primary text; **≥ 4.5:1 (AA)** for secondary text and UI labels.
- Motion: Slow organic easing (`[0.22, 1, 0.36, 1]`), never bouncy, always honoring `prefers-reduced-motion`.
