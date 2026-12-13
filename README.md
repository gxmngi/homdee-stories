# หอมดี มีเรื่องเล่า (Homdee Stories)

เว็บไซต์ความรู้ภาษาไทยเรื่องกลิ่นธรรมชาติ บรรยากาศในบ้าน และข้อควรระวังสำหรับผู้อ่านทุกวัย สร้างด้วย Next.js App Router, React, TypeScript, Tailwind CSS และบทความ MDX ใน repository

## เริ่มใช้งานในเครื่อง

ใช้ Node.js สาย 22 ตั้งแต่ 22.13 ขึ้นไป และ npm โดย CI ใช้ Node.js 22

```powershell
npm ci
Copy-Item .env.example .env.local
npm run dev
```

เปิด [http://localhost:3000](http://localhost:3000) เพื่อดูเว็บ หากใช้ macOS หรือ Linux ให้ใช้ `cp .env.example .env.local` แทน `Copy-Item`

## ตัวแปรสภาพแวดล้อม

ดูค่าเริ่มต้นที่ [.env.example](./.env.example) และอย่า commit `.env.local` หรือ secret

| ตัวแปร                               | ใช้ทำอะไร                                                                                                                     |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`              | URL หลักสำหรับ canonical, metadata, JSON-LD, `sitemap.xml` และ `robots.txt`; ค่าในตัวอย่างใช้ localhost                            |
| `NEXT_PUBLIC_WORKSHOP_ENABLED`      | ต้องเป็น `false` หรือไม่ตั้งค่าเพื่อคง Workshop ไว้; เปลี่ยนเป็น `true` แล้ว build ใหม่เฉพาะเมื่อยืนยันความพร้อมและได้รับอนุญาต                     |
| `WORKSHOP_REGISTRATION_WEBHOOK_URL` | ปลายทางบันทึกการสมัคร Workshop; เว้นว่างไว้จนกว่าจะมี webhook ที่เจ้าของอนุญาตและทดสอบแล้ว เก็บ URL จริงใน secret ของ hosting ไม่ใช่ใน source |

ค่า `http://localhost:3000` ใช้สำหรับการพัฒนาในเครื่องเท่านั้น การ build แบบ Production ต้องตั้ง `NEXT_PUBLIC_SITE_URL` เป็น origin แบบ HTTPS ส่วนการ deploy จริงให้ใช้โดเมนที่จดทะเบียน ผูก HTTPS และตรวจสอบแล้ว

## โครงสร้างหลัก

- `src/app/` — หน้าแรก บทความ แบบสำรวจ About, Privacy, Workshop และ API route
- `src/components/` — ส่วนประกอบ UI, layout, motion และ sections
- `src/lib/` — metadata, MDX, attribution, media และข้อมูลแบบสำรวจ
- `content/articles/` — บทความ MDX แยกตามหมวด
- `content/workshops/schedule.json` — ตารางกิจกรรมที่ยังเป็นข้อมูลคงที่
- `public/images/` และ `public/videos/` — สื่อที่ใช้ในหน้าเว็บ
- `docs/` — [Architecture](./docs/ARCHITECTURE.md), [Design System](./docs/DESIGN_SYSTEM.md), [Compliance checklist](./docs/COMPLIANCE_CHECKLIST.md), [เครดิตภาพ](./docs/IMAGE_CREDITS.md) และ [สถานะ Workshop](./docs/WORKSHOP_PAUSED.md)

## ตรวจคุณภาพ

รันจาก root ของ repository:

```powershell
npm run format:check
npm run lint
npm exec -- next typegen
npm run typecheck
npm run build
```

`npm run format` จัดรูปแบบ source, docs, content, `.agent`, README, config และ GitHub Actions workflow โดยข้าม dependencies, generated files, test evidence และ `.agents` ซึ่งเป็นไฟล์ upstream ของ pstack

Workflow ที่ [`.github/workflows/ci.yml`](./.github/workflows/ci.yml) กำหนดให้ GitHub Actions รันคำสั่งชุดเดียวกันบน pull request และ push เข้า `main` โดยปิด Workshop และใช้ URL สำหรับ build ที่ไม่ใช่ production

## โดเมนและ Production

โดเมนเป้าหมายคือ **หอมดีมีเรื่องเล่า.com** หรือ Punycode **`xn--72cz1bbkn0bqe6c1ab1a8je9je.com`** เป้าหมาย Production เมื่อยืนยันโดเมนและ HTTPS แล้วคือ:

```text
https://xn--72cz1bbkn0bqe6c1ab1a8je9je.com
```

ตรวจเมื่อ 10 ธันวาคม 2026 แล้ว ยังไม่พบระเบียนโดเมนใน Verisign RDAP (HTTP 404) และ DNS ตอบว่าไม่มีชื่อโดเมน จึงยังยืนยันการจดทะเบียนไม่ได้ นอกจากนี้ repository ไม่มีข้อมูลว่าใช้ hosting provider ใด และยังไม่มีสิทธิ์ตรวจ DNS หรือ Production environment

ขั้นตอนที่เหลือ:

1. ให้เจ้าของยืนยันสถานะ registrar และอนุมัติการจดโดเมน
2. ยืนยัน hosting provider และสิทธิ์เข้าถึง project/DNS
3. เพิ่มโดเมนใน hosting แล้วตั้ง DNS ตาม records ที่ provider ระบุ
4. รอ DNS และตรวจว่าโดเมนเปิดผ่าน HTTPS ได้จริง
5. ตั้ง `NEXT_PUBLIC_SITE_URL` ใน Production environment เป็น URL Punycode ที่ยืนยันแล้ว และ deploy หลังได้รับอนุญาต
6. ตรวจ canonical, `og:url`, `sitemap.xml` และ `robots.txt` บนโดเมนจริง

ยังไม่ได้ซื้อโดเมน เปลี่ยน DNS ตั้ง Production environment หรือ deploy; งานเหล่านี้ต้องได้รับอนุญาตและข้อมูลจากเจ้าของก่อน

## Workshop

Workshop ถูกพักไว้โดยตั้ง `NEXT_PUBLIC_WORKSHOP_ENABLED=false`; หน้าและ API ตอบ 404 ตาม [เอกสารสถานะและเงื่อนไขการเปิด](./docs/WORKSHOP_PAUSED.md) ก่อนเปิด เจ้าของต้องยืนยันวันเวลา ราคา สถานที่ จำนวนที่นั่ง เงื่อนไขและข้อความยินยอม พร้อม webhook ทดสอบที่ได้รับอนุญาตและพิสูจน์การบันทึกข้อมูลจริง

## ช่องทางแบรนด์และเครดิต

- TikTok: [@homdee.story](https://www.tiktok.com/@homdee.story)
- Facebook: [หอมดี มีเรื่องเล่า](https://www.facebook.com/people/%E0%B8%AB%E0%B8%AD%E0%B8%A1%E0%B8%94%E0%B8%B5-%E0%B8%A1%E0%B8%B5%E0%B9%80%E0%B8%A3%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B9%80%E0%B8%A5%E0%B9%88%E0%B8%B2/61590656532902/)
- LINE OA: [เพิ่มเพื่อน @611hxcuf](https://line.me/R/ti/p/%40611hxcuf)
- Instagram: ยังไม่มีบัญชีที่ยืนยัน
- เครดิตภาพและสถานะข้อมูลผู้ถ่าย: [docs/IMAGE_CREDITS.md](./docs/IMAGE_CREDITS.md)
