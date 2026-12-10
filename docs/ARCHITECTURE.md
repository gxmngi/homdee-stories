# Architecture — หอมดี มีเรื่องเล่า (Homdee Stories)

## 1. Overview

**Homdee Stories** is an **Education-First Knowledge Hub** built with Next.js App Router, TypeScript (strict), Tailwind CSS, Motion, and local MDX content. Its primary goal is to educate readers of all ages about natural scents, home atmosphere, and safe everyday usage, then guide interested readers gently to LINE OA, the Scent Quiz, and the "Discover Your Scent" Workshop.

## 2. Tech Stack

- **Framework:** Next.js (App Router, React Server Components)
- **Language:** TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`)
- **Styling:** Tailwind CSS + CSS Custom Properties (`src/styles/tokens.css`)
- **Motion:** `motion` (formerly Framer Motion) wrapped in `<MotionConfig reducedMotion="user">`
- **Content:** Local MDX files parsed with `gray-matter` and rendered via `next-mdx-remote/rsc`
- **Fonts:** `Noto Serif Thai` + `IBM Plex Sans Thai` via `next/font/google` (zero layout shift)
- **Quality Gates:** TypeScript `tsc --noEmit`, ESLint (`eslint-config-next`), Prettier

## 3. Directory Structure

```text
homdee-stories/
├── .agent/skills/          # 7 permanent project skills (SKILL.md)
├── docs/                   # Architecture, Design System, Compliance Checklist
├── content/
│   ├── articles/
│   │   ├── scent-knowledge/
│   │   ├── everyday-lifestyle/
│   │   └── myth-safety/
│   └── workshops/          # Structured workshop schedule data
└── src/
    ├── app/                # App Router segments (layout, home, articles, quiz, workshop, about, privacy)
    ├── components/
    │   ├── ui/             # Accessible primitives (Button, Container, Card, etc.)
    │   ├── layout/         # SiteHeader (with font-scale toggle), SiteFooter (with Disclosure), Providers
    │   ├── motion/         # CalmMotionProvider, FadeIn, RevealSection
    │   └── sections/       # Editorial page sections (built in Phase 2+)
    ├── lib/                # mdx.ts, attribution.ts, seo.ts, fonts.ts, motion-tokens.ts
    └── styles/             # tokens.css, globals.css
```

## 4. Key Architectural Patterns

- **Server-First Rendering:** MDX reading, frontmatter parsing, and Thai reading-time estimation run strictly on the server in `src/lib/mdx.ts`.
- **Global Font-Scale Context:** Stored on `<html data-font-scale="normal|large|xlarge">` and synced to `localStorage` (`homdee:font-scale`). CSS variables scale typography cleanly without breaking layouts.
- **Privacy-Safe Attribution:** UTM parameters (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`) and Content IDs (`cid` / `content_id`) are captured in `sessionStorage` and propagated to LINE OA links, Scent Quiz, and Workshop registration forms without third-party tracking cookies.
- **Security Headers:** Configured in `next.config.ts` (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`).
