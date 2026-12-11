---
name: global-universal-uxui
description: Universal Design and WCAG 2.1 AA/AAA accessibility standards for all-ages Thai readers, including >=48px touch targets, Thai typography legibility, and global font-scale state (normal | large | xlarge).
---

# Global Universal UX/UI (`homdee-stories`)

Homdee Stories serves readers **of all ages — from children to older adults**. Every UI decision must prioritize effortless readability, low cognitive load, and calm navigation.

## 1. Accessibility Standard (WCAG 2.1 AA / AAA)

- **Color Contrast:**
  - Body text (`#2B2B2B`) on primary surface (`#FAF8F5` or `#FFFFFF`) must exceed **7:1 (AAA)**.
  - Secondary text (`#595550`) and accent controls (`#556B56`, `#8C6239`) must maintain **≥ 4.5:1 (AA)** for normal text and **≥ 3:1** for large text/UI components.
- **Touch Targets:** Every interactive control (buttons, nav links, font-scale buttons, checkboxes, accordions) must have a minimum clickable/tappable area of **48×48px** (`min-h-12 min-w-12`).
- **Focus Visibility:** Never remove focus outlines. Provide a clear, high-contrast `:focus-visible` ring (`2px solid var(--color-olive)` with `3px` offset).
- **Keyboard & Screen Reader Navigation:**
  - Include a visible-on-focus "ข้ามไปยังเนื้อหาหลัก" (Skip to main content) link at the top of `layout.tsx`.
  - Use semantic landmarks (`<header>`, `<nav aria-label="...">`, `<main id="main-content">`, `<article>`, `<footer>`).
  - One `<h1>` per page; never skip heading levels.

## 2. Thai Readability Rules

- **Body Font:** Round-headed Thai sans-serif (`IBM Plex Sans Thai` or `Sarabun`) for effortless scanning by older eyes.
- **Heading Font:** Warm Thai serif (`Noto Serif Thai`) for editorial warmth and hierarchy.
- **Base Size & Rhythm:**
  - Body text: **≥ 18px** (`1.125rem`) at default (`normal`) scale.
  - Line height: **1.75 – 1.85** for Thai body copy (extra vertical room for Thai tone marks and upper/lower vowels).
  - Measure (line length): **55 – 72 characters** (`max-w-[65ch]`) for article prose.

## 3. Global Font-Scale System (`ก / ก+ / ก++`)

- Supported states: `'normal' | 'large' | 'xlarge'`.
- Implementation via `data-font-scale` attribute on `<html>` (`document.documentElement`) synchronized with `localStorage` (`homdee:font-scale`).
- CSS scaling tokens in `src/styles/tokens.css`:
  - `normal`: `--font-scale: 1` (base 18px)
  - `large`: `--font-scale: 1.15` (~20.7px)
  - `xlarge`: `--font-scale: 1.3` (~23.4px)
- Use `rem` / CSS `calc()` based on `--font-scale` so all body text, headings, and prose scale gracefully without horizontal overflow or clipped labels.
- The `ก / ก+ / ก++` control must live prominently in the top header with clear `aria-pressed` states and accessible labels.

## 4. All-Ages Navigation & Anti-Friction

- Maximum 5 top-level navigation items with plain, jargon-free Thai labels.
- No hover-only mega menus; every action works cleanly on tap/click.
- Clear breadcrumbs on article pages so readers always know where they are.
- Explicit labels on form inputs (never rely on placeholder text alone); show clear, gentle validation messages in Thai.
