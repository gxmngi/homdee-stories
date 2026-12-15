---
name: homdee-thai-typography
description: "Review Thai type in Homdee headings, editorial copy, controls and animated text. ใช้ตรวจสระ วรรณยุกต์ การตัดคำไทย ระยะบรรทัด และขนาดตัวอักษร"
---

# Homdee Thai Typography

Read [design decisions](../../../DESIGN.md), [Thai editorial guidance](../../../.agent/skills/sensory-olfactory-storytelling/SKILL.md) and [reader controls](../../../.agent/skills/global-universal-uxui/SKILL.md). Inspect src/lib/fonts.ts, src/styles/journal.css and the rendered target before prescribing sizes.

Check “หอมดี มีเรื่องเล่า”, “กลิ่น” and real long article titles at 360 and 390 CSS pixels, then at tablet and desktop sizes. Exercise normal, large and xlarge via the actual font control. Inspect before and after fonts resolve. At opening, midpoint and rest look for clipped upper vowels, tone marks, below-base marks, overlaps and single syllables stranded by wrapping. Preserve the complete accessible heading when using animated spans. Avoid splitting combining sequences. Inspect Thai clusters visually even with a segmenter. Use [Thai script resources](https://www.w3.org/TR/thai-lreq/) for ambiguous breaks.

Adjust the smallest scope that fixes the cause. Prefer natural Thai wrapping, line box clearance and a wider text measure to shrinking copy. Distinguish project targets from WCAG requirements. Report route, viewport, text scale, sample phrase and screenshot for each confirmed defect. Explicitly identify untested device/font combinations.
