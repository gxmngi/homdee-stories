---
name: sensory-olfactory-storytelling
description: Cross-modal sensory design for translating invisible botanical scents into visual light, texture, time-of-day, olfactory note architecture, and Thai typography micro-craft — without showing product bottles.
---

# Sensory Olfactory Storytelling & Thai Micro-Craft (`homdee-stories`)

Scent cannot be smelled through a glass screen. Without deliberate sensory translation, a natural-scent website quickly degrades into a generic home-decor or lifestyle blog. This skill bridges the gap between screen and olfaction while respecting zero-bottle compliance.

## 1. Cross-Modal Sensory Translation (Making Photos "Smellable")

- **Luminous Natural Color Grading:** Never drain botanical photography with heavy gray/muddy desaturation (`saturate < 0.75`). Keep natural botanical oils, sunlit citrus, damp wood grain, and fresh green leaves luminous and tactile (`brightness(1.01) contrast(1.04) saturate(1.03)`).
- **Evocative Sensory Micro-Captions:** Pair key botanical photography with concrete physical cues — temperature, time of day, moisture, or plant action (e.g., _"เปลือกมะกรูดสดที่เพิ่งบิดน้ำมันออกมา · ละอองแดดยามเช้า"_, _"เนื้อไม้ฮิโนกิเปียกน้ำค้างหลังฝนซา"_).
- **Time-Based Olfactory Architecture:** Use interactive or visual note breakdowns (**Top Notes · 0–15 min → Heart Notes · 15–60 min → Base Notes · 2–6 hrs**) to help readers feel how scent unfolds over time.
- **Restrained Living Breath:** Subtle slow breathing zoom (`scale 1.0 → 1.05` over `16–18s`) on hero photography evokes warm air movement, and **MUST** stop immediately under `@media (prefers-reduced-motion: reduce)`.

## 2. Thai Editorial Typography Micro-Craft (Blind Spots AI Often Misses)

- **Protect Upper Vowels & Tone Marks:** Thai scripts stack upper vowels (`ิ ี ึ ื ั`) and tone marks (`่ ้ ๊ ๋`). Never apply `overflow: hidden` to headings with `line-height < 1.35` without adding vertical breathing padding (`py-1` / `padding-block: 0.2em`) so tone marks never clip.
- **Prevent Thai Orphans:** Always apply `text-wrap: balance` on centered or display Thai headings (`<h1>`, `<h2>`) so a single 1-syllable word (like _"กลิ่น"_ or _"บ้าน"_) never falls alone onto a trailing line.
- **All-Ages Weight Discipline:** Never use `font-weight: 200` or `300` for Thai body paragraphs. Keep Thai body copy at `weight: 400`, `size ≥ 18px` (`1.125rem`), and `line-height: 1.85–1.95`.
