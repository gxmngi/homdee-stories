---
name: homdee-compliance-pdpa
description: Strict brand compliance and Thailand PDPA guardrails for Homdee Stories — zero product bottles/logos/prices/buy buttons, zero medical claims, transparent independent advisor disclosure, and unbundled opt-in consent.
---

# Compliance & PDPA Guardrails (`homdee-stories`)

These rules are **hard business and legal constraints**. Violating any item below is a blocking defect.

## 1. Zero Hard-Sell / Product Display Prohibition (Public Frontend)

- **NEVER** display product bottles, product packaging photos, or third-party brand logos on the public website.
- **NEVER** display product prices, promotion discounts, PV/BV points, or e-commerce cart elements.
- **NEVER** use hard-sell CTAs such as "สั่งซื้อเลย", "ซื้อทันที", "หยิบใส่ตะกร้า", or "โปรโมชันพิเศษ".
- **Approved CTAs:** "คุยเรื่องกลิ่นกับเราทาง LINE", "ร่วม Workshop Discover Your Scent", "ลองทำแบบสำรวจกลิ่นที่ใช่", "อ่านบทความต่อ".

## 2. Zero Medical / Therapeutic Claims (Content & SEO)

- **NEVER** claim that any scent or essential oil cures, treats, prevents, or diagnoses any disease or medical condition.
- **Forbidden phrases (examples):** รักษาไมเกรน, แก้นอนไม่หลับ, รักษาภูมิแพ้, ฆ่าเชื้อไวรัส, ลดความดัน, บำบัดโรคซึมเศร้า, ทดแทนยา.
- **Allowed framing:** Describe sensory experience, atmosphere, and daily rituals only (e.g., "ช่วยสร้างบรรยากาศที่สงบก่อนเข้านอน", "กลิ่นโทนสมุนไพรที่ให้ความรู้สึกโปร่งสบาย", "เหมาะสำหรับมุมพักผ่อนหลังเลิกงาน").
- **Audit Scope:** Applies to article body, headings, excerpts, `<title>`, `<meta name="description">`, OpenGraph tags, image `alt` text, and JSON-LD.

## 3. Transparent Independent Advisor Disclosure

- The site footer and `/about` page must clearly and transparently disclose that **หอมดี มีเรื่องเล่า (Homdee Stories)** is an independent educational space run by an independent aroma advisor, not an official corporate storefront or medical clinic.
- Keep the tone honest, warm, and matter-of-fact — never hidden in unreadable tiny text.

## 4. Thailand PDPA Consent Architecture

- Dedicated `/privacy` page explaining data collected (e.g., name, contact details for Workshop registration), purpose, retention period, and data subject rights.
- **Unbundled Consent (Mandatory):**
  1. Checkbox 1 (Required for registration): Consent to use contact details strictly to coordinate the requested Workshop.
  2. Checkbox 2 (Optional): Separate consent to receive future educational stories or workshop invitations.
- **NEVER pre-check** any consent checkbox (`defaultChecked` must always be `false`).
- Store timestamp and policy version whenever a user submits a consent form.
