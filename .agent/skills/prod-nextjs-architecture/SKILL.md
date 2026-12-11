---
name: prod-nextjs-architecture
description: Production-grade Next.js App Router architecture, strict TypeScript standards, clean folder boundaries, performance budgets, security headers, and linting/formatting standards for Homdee Stories.
---

# Production Next.js Architecture (`homdee-stories`)

Use this skill whenever creating routes, layouts, server/client components, utilities, or build configurations in `homdee-stories`.

## 1. Core Stack & Principles

- **Framework:** Next.js App Router with React Server Components (RSC) by default.
- **Language:** TypeScript with `strict: true`, `noUncheckedIndexedAccess: true`, and zero `any` types.
- **Styling:** Tailwind CSS v4 + CSS custom properties in `src/styles/tokens.css`.
- **Client Boundary Discipline:** Keep `'use client'` at the smallest leaf component possible (e.g., font-scale toggle, motion wrappers, quiz form, attribution capture). Never mark page shells or data loaders as client components unnecessarily.

## 2. Folder Boundaries & Ownership

- `src/app/` — App Router route segments (`layout.tsx`, `page.tsx`, `loading.tsx`, `not-found.tsx`, route handlers). Keep route files thin; delegate UI to `src/components/` and logic to `src/lib/`.
- `src/components/ui/` — Accessible primitive components (Button, Card, Container, Badge, Link) with no business logic.
- `src/components/layout/` — Global structural chrome (`SiteHeader`, `SiteFooter`, `FontScaleToggle`, `Providers`).
- `src/components/motion/` — Reusable calm motion wrappers (`CalmMotionProvider`, `FadeIn`, `RevealSection`) respecting `prefers-reduced-motion`.
- `src/components/sections/` — Composed editorial page sections (Hero, ArticleGrid, WorkshopBanner, QuizTeaser).
- `src/lib/` — Pure utilities and domain logic (`mdx.ts`, `attribution.ts`, `seo.ts`, `fonts.ts`, `motion-tokens.ts`).
- `src/styles/` — Design tokens (`tokens.css`) and global stylesheet (`globals.css`).
- `content/articles/` — MDX editorial articles grouped by the 3 pillars (`scent-knowledge`, `everyday-lifestyle`, `myth-safety`).
- `content/workshops/` — Structured workshop schedules and metadata.
- `docs/` — Living engineering, design, and compliance documentation.

## 3. Performance Budget & Core Web Vitals

- **LCP:** ≤ 2.5s on 4G mobile. Always use `next/image` with explicit dimensions and `priority` only on above-the-fold hero media.
- **CLS:** ≤ 0.05. Load Google Fonts exclusively via `next/font/google` in `src/lib/fonts.ts` with `display: 'swap'`.
- **INP:** ≤ 200ms. Avoid heavy client-side JS bundles; keep MDX parsing and reading-time calculation strictly on the server.
- **Static Generation:** Prefer Static Site Generation (`generateStaticParams`) for all MDX articles and pillar pages.

## 4. Security Headers & Hardening

Configured in `next.config.ts`:

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
- Never expose secrets in `NEXT_PUBLIC_*` variables.

## 5. Quality Gates

Before any phase or PR is considered complete, all three commands must exit with code 0:

1. `npm run typecheck` (`tsc --noEmit`)
2. `npm run lint` (`eslint`)
3. `npm run build` (`next build`)
