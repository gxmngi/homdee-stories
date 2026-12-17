---
name: homdee-visual-review
description: "Run a visual and interaction review of Homdee pages before delivery. ใช้ตรวจหน้าจอจริง คลิปเปิดเว็บ มือถือ คีย์บอร์ด และเส้นทางบทความกับ Quiz"
---

# Homdee Visual Review

Read [the product brief](../../../PRODUCT.md) and [design decisions](../../../DESIGN.md). Review only the requested surface. For site-wide verification follow [the local smoke guide](../verify-homdee-stories/SKILL.md) and [feature map](../verify-homdee-stories/features/README.md). Use an existing verified local server or start a loopback server with Workshop disabled. Stop only a server you started unless asked to leave it running. Never send LINE messages or submit a live form during a review.

Observe the first viewport at 360×800, 390×844, 768×1024 and 1440×900 where practical. For opening motion, record a real reload through first scroll and compare frames around 0.3, 0.8, 1.5 and 2.5 seconds. Note actual browser, motion preference and timing origin. Check normal and reduced motion separately. For homepage work follow the [editorial checks](../../../docs/DESIGN_REVIEW.md). Check the title, image and reading order, immediate CTA access, focus visibility and whether a hash jump replays the intro. If a clip cannot be captured, label the stills and explain the gap. For timing conflicts consult [choreograph](../choreograph/SKILL.md).

Exercise tap, keyboard and swipe without trapping vertical scrolling. For content changes check Thai text with [the type review](../homdee-thai-typography/SKILL.md). Verify the relevant paths from article discovery to saving and reopening, Quiz to passport to article, and back. Check Workshop 404 only on local with the feature off. Keep comparisons on the same viewport, fonts, content and motion preference.

Save evidence outside application code, e.g. evidence/studio/<run>/. Report failures first with reproducible actions and before/after evidence for changes. Separate observed results, hypotheses and untested cases. A passing smoke test alone cannot establish visual quality.
