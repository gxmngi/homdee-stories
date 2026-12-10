# หอมดี มีเรื่องเล่า

เว็บความรู้เรื่องกลิ่นจากพืช วิธีอยู่กับกลิ่นในบ้าน และข้อควรระวังสำหรับทุกวัย สร้างด้วย Next.js, React, Tailwind และ MDX

หน้าสาธารณะไม่แสดงขวด โลโก้สินค้า หรือราคา

## รันในเครื่อง

```bash
npm install
cp .env.example .env.local
npm run dev
```

เปิด http://localhost:3000

```bash
npm run lint
npm run build
```

## ตัวแปรแวดล้อม

คัดลอกจาก `.env.example`

| ตัวแปร | ใช้ทำอะไร |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | โดเมนใน canonical, sitemap และ JSON-LD |
| `CONTACT_TO_EMAIL` | กล่องที่รับแบบฟอร์มติดต่อ อ่านฝั่งเซิร์ฟเวอร์เท่านั้น |
| `CONTACT_FROM_EMAIL` | ผู้ส่งที่ Resend ยอมรับ |
| `RESEND_API_KEY` | คีย์ Resend สำหรับ `POST /api/contact` |
| `WORKSHOP_ENABLED` | ปล่อยว่างหรือ `false` หน้าเวิร์กช็อปจะ 404 |

ถ้าคีย์หรือผู้รับยังไม่ตั้ง แบบฟอร์มจะไม่ขึ้นว่าส่งสำเร็จ

## เนื้อหา

บทความอยู่ที่ `content/articles/<หมวด>/<slug>.mdx`

ภาพและเครดิตอยู่ที่ `public/images/editorial/` กับ `docs/IMAGE_CREDITS.md`

ฮีโร่วิดีโอสลับได้ที่ `src/lib/hero.ts` อ่าน `docs/HERO.md`

เวิร์กช็อปถูกพักไว้ อ่าน `docs/WORKSHOP_PAUSED.md`

ช่องทางที่โชว์คือ TikTok `@homdee.story` และ Facebook ของแบรนด์ ยังไม่แสดง Instagram หรือ LINE
