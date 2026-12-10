# เวิร์กช็อปถูกพักไว้

หน้า `/workshop` ลิงก์ในเมนู ฟุตเตอร์ หน้าแรก บทความ แบบสำรวจ และ `sitemap` ไม่แสดงเมื่อแฟล็กปิด
`POST /api/workshop-register` ตอบ 404

รหัสเก่ายังอยู่ในที่เดิม:

- `src/app/workshop/page.tsx`
- `src/app/api/workshop-register/route.ts`
- `src/components/sections/WorkshopRegistrationForm.tsx`
- `content/workshops/schedule.json`

## วิธีเปิดกลับ

ค่านี้ถูกฝังตอน build เพราะเมนูเป็นคอมโพเนนต์ฝั่งเบราว์เซอร์ ต้อง build ใหม่หลังเปลี่ยน

1. ตั้ง `NEXT_PUBLIC_WORKSHOP_ENABLED=true`
2. ตั้ง `WORKSHOP_REGISTRATION_WEBHOOK_URL` เป็นปลายทางที่บันทึกข้อมูลจริง (เช่น Apps Script หรือบริการที่รับ JSON)
   ถ้าเปิดแฟล็กแต่ไม่ตั้ง webhook ฟอร์มจะไม่ขึ้นว่าสำเร็จ ระบบตอบ 503 ว่ายังไม่บันทึกข้อมูล
3. ตรวจราคา จำนวนที่นั่ง และสถานที่ใน `content/workshops/schedule.json` ก่อนเปิด เพราะตัวเลขนั้นยังเป็นค่าคงที่
4. build และ deploy ใหม่ ลิงก์จะกลับมาเอง ไม่ต้องแก้เมนูทีละจุด

เมื่อแฟล็กไม่ได้เป็น `true` การเข้า `/workshop` ได้หน้า 404 ภาษาไทย
