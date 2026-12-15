# Design System — หอมดี มีเรื่องเล่า (Homdee Stories)

## 1. Visual Direction

**Warm Editorial + Universal Design** inspired by _Kinfolk_, _MUJI Stories_, _The School of Life_, and _Kew Gardens_. Designed to feel calm, tactile, and welcoming for readers of all ages — from children to older adults.

## 2. Anti-AI-Slop Rules

- No stark `#FFFFFF` with neon purple/blue gradients.
- No Glassmorphism (`backdrop-blur` frosted cards over loud gradients).
- No floating 3D icons or generic SaaS bento grids.
- No intrusive pop-ups on page load.
- No uncanny AI-generated stock imagery.

## 3. ใช้ชิ้นส่วนจริงตรวจงาน

เปิด [หน้าตัวอย่าง](http://localhost:3000/design-system) เมื่อรัน npm run dev เลือกขนาดฉากแล้วลองเล่นซ้ำ ตรวจคลังเรื่องและแบบสำรวจด้วยข้อมูลของเว็บ หน้านี้เปิดเฉพาะ development ปุ่มเล่นซ้ำอยู่ในหน้าตัวอย่างเท่านั้น การย่อกรอบช่วยตรวจการจัดวาง แต่ควรลองเมนูและคีย์บอร์ดบนหน้าเต็มอีกครั้ง

ดู [ทิศทางภาพ](../DESIGN.md) และ [เครดิต](IMAGE_CREDITS.md) ก่อนเลือกภาพ ใช้วัตถุที่สื่อถึงกลิ่นในเรื่อง เช่น เปลือกส้มในมือหรือดอกมะลิข้างหน้าต่าง ตรวจจุดเด่นของภาพเมื่อครอปบนมือถือ เว้นพื้นที่สงบหลังข้อความ

## 4. สีและตัวอักษร

ใช้ [tokens.css](../src/styles/tokens.css) เป็นแหล่งค่าสี ระยะ และขนาดตัวอักษรกลาง

| ตัวแปร                  | การใช้งาน                  |
| ---------------------- | ------------------------- |
| --cream / --ink        | พื้นหน้าและข้อความหลัก         |
| --sea / --mist         | ปุ่มหลัก ลิงก์ และพื้นสถานะที่เลือก |
| --amber / --sand       | รายละเอียดโทนอุ่นและวัสดุในภาพ |
| --color-text-secondary | ข้อมูลประกอบที่ยังต้องอ่านได้ชัด   |

ใช้ Manrope และ Anuphan กับชื่อเว็บและเมนู ใช้ Noto Serif Thai กับชื่อบทความ และ IBM Plex Sans Thai Looped กับเนื้อหา ตั้งต้น 18px ระยะบรรทัด 1.85 ใช้เมนู 16px และคำกำกับ 14px ตามค่าเริ่มต้นของเบราว์เซอร์ ตรวจที่ซูม 100% และ 200% ให้สระและวรรณยุกต์อยู่ครบ พยายามเก็บวลีสั้นไว้ด้วยกันเมื่อจอแคบ

## 5. การตอบสนองและการเคลื่อนไหว

- ใช้ .btn และ .btn-primary จาก [globals.css](../src/styles/globals.css) พื้นที่แตะอย่างน้อย 48 × 48px สำหรับปุ่มและเครื่องมือ แสดงกรอบโฟกัสเมื่อใช้คีย์บอร์ด ตั้งเป้าคอนทราสต์ 7 ต่อ 1 สำหรับข้อความหลัก และ 4.5 ต่อ 1 สำหรับคำกำกับ
- ใช้ --press และ --feedback เมื่อกดหรือเปลี่ยนสถานะ อ่านเวลาของการเปลี่ยนคำถามและสไลด์จาก [motion-tokens.ts](../src/lib/motion-tokens.ts)
- [ฉากเปิด](../src/styles/journal.css) เริ่มจากภาพ ตามด้วยชื่อไทยและคำโปรย ปุ่มต้องใช้งานได้ระหว่างเปิด เมื่อเปิด reduced motion ให้เห็นเนื้อหาได้ทันทีโดยไม่เลื่อนหรือซูม
- ก่อนส่งงานลองที่ 320, 360, 390, 768px และเดสก์ท็อป ตรวจการค้นหาแล้วรีเฟรช ย้อนกลับจากบทความ ทำแบบสำรวจจนเห็นผล และลองคัดลอกเมื่อเบราว์เซอร์ปฏิเสธสิทธิ์
