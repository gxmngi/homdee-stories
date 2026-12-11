---
name: seo-mdx-knowledge-hub
description: MDX Knowledge Hub architecture for Homdee Stories covering the 3 editorial pillars (Scent Knowledge, Everyday Lifestyle, Myth & Safety), Thai reading time, JSON-LD structured data, and compliant Thai SEO/OpenGraph.
---

# SEO & MDX Knowledge Hub (`homdee-stories`)

Homdee Stories is an **Education-First Knowledge Hub**. Articles are stored as local MDX files in `content/articles/` and statically generated for speed and search clarity.

## 1. The 3 Editorial Pillars

Every article belongs to exactly one pillar directory under `content/articles/`:

1. `scent-knowledge/` — ความรู้เรื่องกลิ่นและพฤกษศาสตร์ (Scent Knowledge: botanical notes, extraction basics, scent families).
2. `everyday-lifestyle/` — กลิ่นกับการจัดบรรยากาศในชีวิตประจำวัน (Everyday Lifestyle: home atmosphere, reading corners, bedtime wind-down rituals).
3. `myth-safety/` — ความเข้าใจผิดและข้อควรระวัง (Myth & Safety: dilution basics, pets, children, pregnancy, ventilation, myth busting).

## 2. Standard MDX Frontmatter Schema

Every `.mdx` file must include validated frontmatter:

```yaml
title: "ชื่อบทความภาษาไทยที่อ่านง่ายและเป็นธรรมชาติ"
slug: "url-friendly-english-slug"
pillar: "scent-knowledge" # scent-knowledge | everyday-lifestyle | myth-safety
excerpt: "คำอธิบายสั้น 1-2 ประโยค (120-160 ตัวอักษร) สำหรับการ์ดและ meta description"
publishedAt: "2026-12-03"
updatedAt: "2026-12-03"
author: "ทีมบรรณาธิการ หอมดี มีเรื่องเล่า"
tags: ["กลิ่นธรรมชาติ", "ความรู้พื้นฐาน"]
contentId: "ART-SK01" # Attribution content ID for funnel tracking
safetyNote: "เนื้อหานี้จัดทำขึ้นเพื่อให้ความรู้ด้านกลิ่นและการจัดบรรยากาศเท่านั้น ไม่ใช่คำแนะนำทางการแพทย์"
featured: false
```

## 3. Thai Reading Time Calculation

- Thai text does not separate words with spaces, so standard English `words / 200` estimators fail.
- Compute Thai reading time in `src/lib/mdx.ts` using character-based estimation for Thai (~600–700 Thai characters per minute) combined with Latin word count (~200 words per minute), rounded up to at least `1` minute (`"อ่านประมาณ X นาที"`).

## 4. Technical SEO & Structured Data (`src/lib/seo.ts`)

- Every page exports Next.js `Metadata` (`title`, `description`, `alternates.canonical`, `openGraph`, `twitter`).
- Title template: `%s | หอมดี มีเรื่องเล่า (Homdee Stories)`.
- Include clean JSON-LD schemas:
  - `Organization` / `WebSite` on the root layout / home page.
  - `Article` (with `headline`, `description`, `datePublished`, `dateModified`, `author`, `inLanguage: "th-TH"`) on article detail pages.
  - `BreadcrumbList` on article and pillar pages.
- **Compliance SEO Check:** Never put medical or disease-treatment keywords in `<title>`, `<meta name="description">`, `keywords`, or JSON-LD.
