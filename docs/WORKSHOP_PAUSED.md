# เวิร์กช็อปถูกพักไว้

หน้า `/workshop` ลิงก์ในเมนู และเส้นทาง `POST /api/workshop-register` ไม่ได้เปิดบนเว็บสาธารณะ

รหัสเก่ายังอยู่ในที่เดิม เพื่อเปิดกลับ:

- `src/app/workshop/page.tsx`
- `src/app/api/workshop-register/route.ts`
- `src/components/sections/WorkshopRegistrationForm.tsx`
- `content/workshops/schedule.json`

## วิธีเปิดกลับ

1. ตั้ง `WORKSHOP_ENABLED=true` ใน environment ของเซิร์ฟเวอร์
2. ต่อท้ายฟอร์มกับระบบที่บันทึกจริง ใน `src/app/api/workshop-register/route.ts` ตอนนี้แม้เปิดแฟล็ก เส้นทางก็ตอบ 503 และไม่บอกว่าสมัครสำเร็จ
3. ใส่ลิงก์กลับที่เมนู ฟุตเตอร์ `sitemap.ts` และท้ายบทความด้วยตัวเอง ตอนนี้ไม่มีลิงก์ชี้มาที่หน้านี้
4. ตรวจข้อความราคาและจำนวนที่นั่งใน `content/workshops/schedule.json` ก่อนเปิด เพราะตัวเลขนั้นยังเป็นค่าคงที่

เมื่อแฟล็กไม่ได้ตั้งเป็น `true` การเข้า `/workshop` ได้หน้า 404 ภาษาไทย
