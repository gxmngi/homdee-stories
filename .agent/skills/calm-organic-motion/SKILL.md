---
name: calm-organic-motion
description: Slow, unhurried organic motion system using Motion (Framer Motion) with natural easing, strict prefers-reduced-motion compliance, and centralized motion tokens.
---

# Calm Organic Motion (`homdee-stories`)

Motion in Homdee Stories should feel like **slow breath, turning a paper page, or light shifting across a wall** — never bouncy, urgent, or distracting.

## 1. Non-Negotiable Motion Rules

- **Global Reduced Motion:** Wrap the application in `<MotionConfig reducedMotion="user">` inside `src/components/motion/CalmMotionProvider.tsx`.
- **No Bouncy Springs:** Never use high-stiffness or under-damped springs (`bounce > 0`, rapid overshoot, or elastic snaps).
- **Subtle Displacement Only:** Vertical entrance shifts must stay small (`8px` to `16px` max). Never fly elements in from the edges of the screen.
- **No Perpetual Distraction:** No spinning badges, pulsing CTA buttons, or continuous parallax that triggers vestibular discomfort.
- **GPU-Friendly Properties Only:** Animate `opacity` and `transform` (`y`, `scale`) only — never `height`, `width`, `top`, or `margin`.

## 2. Centralized Motion Tokens (`src/lib/motion-tokens.ts`)

Always import timing and easing constants from `src/lib/motion-tokens.ts` instead of hardcoding magic numbers:

- `CALM_EASE`: `[0.22, 1, 0.36, 1]` (gentle organic ease-out deceleration).
- `BREATHE_EASE`: `[0.4, 0, 0.2, 1]` (smooth symmetric ease-in-out).
- `DURATION`:
  - `micro`: `0.22` (hover/focus feedback)
  - `gentle`: `0.55` (standard content fade/reveal)
  - `slow`: `0.85` (editorial hero / section reveal)
- `STAGGER`: `0.08` (calm sequential rhythm for lists/cards).
- `VIEWPORT_ONCE`: `{ once: true, amount: 0.15 }` — elements animate in once and stay calm; never re-trigger annoyingly on scroll up/down.

## 3. Reusable Wrappers (`src/components/motion/`)

- Use `<FadeIn>` for editorial headings, paragraphs, and media frames.
- Use `<RevealSection>` for page bands and article grids.
- Keep all motion wrappers lightweight `'use client'` boundaries so parent Server Components remain server-rendered.
