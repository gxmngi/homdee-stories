# คู่มือสกิลดีไซน์ Homdee

## เลือกตามการตัดสินใจ

เริ่มจากโจทย์ที่ต้องตัดสินใจ ใช้เฉพาะสกิลที่เกี่ยวข้อง งานตรวจอย่างเดียวให้รายงานก่อนและคงไฟล์เว็บเดิม

- กำหนดทิศทางรวมหลายส่วน → [homdee-creative-director](../.agents/skills/homdee-creative-director/SKILL.md)
- แยกหลักการจากเรฟ → [homdee-reference-analysis](../.agents/skills/homdee-reference-analysis/SKILL.md)
- เลือกว่าจะทำฟีเจอร์ใดก่อน → [homdee-product-judgment](../.agents/skills/homdee-product-judgment/SKILL.md)
- วิจารณ์จุดติดขัดบนหน้าจอ → [homdee-design-critique](../.agents/skills/homdee-design-critique/SKILL.md)
- เทียบส่วนประกอบเดียวกันข้ามหน้า → [homdee-brand-consistency](../.agents/skills/homdee-brand-consistency/SKILL.md)
- ประเมินผลต่อผู้อ่านหลังเปลี่ยน → [homdee-outcome-review](../.agents/skills/homdee-outcome-review/SKILL.md)

ดู [บุคลิกภาษา](BRAND_PERSONALITY.md) · [เรฟ](REFERENCE_LIBRARY.md) · [การเคลื่อนไหว](MOTION_LANGUAGE.md) · [สถานะโต้ตอบ](INTERACTION_PATTERNS.md) · [เหตุผลที่เลือก](DESIGN_DECISIONS.md)

อ่าน [PRODUCT.md](../PRODUCT.md) และ [DESIGN.md](../DESIGN.md) เป็นฐาน ใช้ชื่อที่ Codex แสดงในรายการสกิล เครื่องที่ตรวจแสดงชื่อระดับโปรเจกต์เป็น `pstack:<ชื่อ>` ถ้าไม่มี namespace ให้เลือกชื่อสั้นหรืออ้างไฟล์จาก .agents/skills โดยตรง

## ตัวอย่างคำสั่ง

- `$pstack:homdee-art-direction` ดูหน้าแรกและเสนอวิธีให้ภาพเทียนเด่นขึ้นโดยคงโครงเดิมและส่วนล่างไว้ ยังไม่แก้ไฟล์
- `$pstack:homdee-thai-typography` ตรวจวรรณยุกต์ในชื่อเว็บระหว่างเปิด ชื่อบทความยาว และ Quiz เมื่อปรับขนาดตัวอักษร
- `$pstack:homdee-visual-review` ตรวจเว็บ local ที่มือถือและเดสก์ท็อป เก็บหลักฐานสองโหมดการเคลื่อนไหวและทดสอบเส้นทางอ่านเรื่องกับ Quiz

## เลือกตามปัญหา

- ภาพและน้ำหนักสายตา ใช้ [art direction](../.agents/skills/homdee-art-direction/SKILL.md) กับ [คู่มือภาพ](../.agent/skills/sensory-olfactory-storytelling/SKILL.md) และ [คู่มือบรรณาธิการ](../.agent/skills/anti-ai-slop-editorial/SKILL.md)
- จังหวะช็อตเปิด ใช้ choreograph และ calm-organic-motion ตรวจจุดที่ควรขยับด้วย find-animation-opportunities ตรวจภาพรวมด้วย improve-animations และใช้ animation-performance เมื่อเห็นอาการสะดุด
- มือถือ ใช้ mobile-native และ global-universal-uxui ร่วมกับ [คู่มืออักษรไทย](../.agents/skills/homdee-thai-typography/SKILL.md) ใช้ break-ui ทดสอบข้อมูลสุดขอบ และ prototype ในพื้นที่ทดลองเท่านั้น
- ก่อนส่ง ใช้ [visual review](../.agents/skills/homdee-visual-review/SKILL.md) และ [verify-homdee-stories](../.agents/skills/verify-homdee-stories/SKILL.md) ตรวจ performance, core-web-vitals และ accessibility ตามขอบเขต แยกผลในเครื่องกับข้อมูลผู้ใช้จริง
- เครื่องนี้มี Impeccable, frontend-design, animate, motion, review-animations และ web-design-guidelines ระดับผู้ใช้ด้วย สกิลเหล่านี้ต้องติดตั้งแยกในเครื่องอื่น สำหรับ UI ให้เลือก unslop ของ Damir Sokolovsky ที่ ~/.codex/skills/unslop ส่วน pstack:unslop ใช้กับงานเขียน

## ที่มาและการดูแล

- [emilkowalski/skills](https://github.com/emilkowalski/skills/tree/8660acef2380863cd8a6f40febd208e4f396d0d2) · [MIT](../.agents/licenses/emilkowalski.txt) · 8660acef2380863cd8a6f40febd208e4f396d0d2
  - choreograph, mobile-native, animation-performance, break-ui, prototype, find-animation-opportunities, improve-animations
- [addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills/tree/afa8da942115f2961fdbfa80807ea0b232ff6c00) · [MIT](../.agents/licenses/addyosmani.txt) · afa8da942115f2961fdbfa80807ea0b232ff6c00
  - core-web-vitals, performance, accessibility รวม web-quality-audit, seo และ best-practices เพื่อให้ลิงก์ข้ามสกิลครบ

เก็บโฟลเดอร์ skills/<ชื่อ> ตามต้นทาง ใช้ agents/openai.yaml กำหนดการเรียกแบบระบุชื่อสำหรับ prototype และสามตัวเสริมของ Addy โดยย้าย disable-model-invocation ของ prototype ออกจาก frontmatter เพื่อรองรับตัวตรวจ Codex เก็บใบอนุญาตใน .agents/licenses

เอกสารเดิมเก้าตัวใน .agent/skills เป็นแหล่งข้อมูลหลัก ไฟล์ชื่อเดียวกันใน .agents/skills ชี้กลับด้วยเส้นทางสัมพัทธ์ เมื่ออัปเดตให้แก้คู่มือหลักและตรวจลิงก์จากทั้งสองตำแหน่ง ทดสอบด้วย Codex skills/list และ quick_validate.py ก่อนส่งงาน อย่าอัปเดตทับโฟลเดอร์ pstack ทั้งชุดโดยไม่เก็บสกิลเฉพาะโปรเจกต์

## ตรวจ HTML ด้วยเครื่องมือเสริม

สคริปต์ web-quality-audit ใช้ Bash และ jq เครื่องนี้มี [jq 1.8.2](https://github.com/jqlang/jq/releases/tag/jq-1.8.2) แบบพกพาใน .agents/.local/bin ซึ่งไม่เก็บใน Git เครื่องอื่นใช้ jq ใน PATH ได้ เรียกจาก Git Bash ที่รากโปรเจกต์เมื่อมี HTML จาก build แล้ว

```bash
PATH="$PWD/.agents/.local/bin:$PATH" bash .agents/skills/web-quality-audit/scripts/analyze.sh .next/server/app/index.html
```

ตรวจ HTML ที่สร้างแล้วด้วยการค้นหารูปแบบเท่านั้น ตรวจคำเตือนกับ DOM และ Network ก่อนสรุปว่าเป็นปัญหาจริง
