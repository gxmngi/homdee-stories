# เครดิตภาพในที่เก็บนี้

ภาพสไลด์หน้าแรก `public/story/tea.webp` และ `public/story/shared-home.webp` สร้างด้วย OpenAI ImageGen โดยใช้ `public/story/cozy.webp` เป็นภาพอ้างอิงแสงและสี

ตรวจไฟล์ใน `public/images/editorial` เมื่อ 10 ธันวาคม 2026

ทุกไฟล์ `.jpg` มีเฉพาะโปรไฟล์สี sRGB (ข้อความลิขสิทธิ์ของโปรไฟล์คือ Hewlett-Packard / IEC ไม่ใช่ชื่อช่างภาพ) ไม่มี EXIF ของผู้ถ่าย กล้อง ลิขสิทธิ์ หรือ URL ต้นทาง

เว็บไซต์ไม่แสดงชื่อผู้ถ่ายที่ยังตรวจสอบไม่ได้ การไม่มี EXIF ไม่ได้ยืนยันสิทธิ์ใช้งาน

## รายการที่ต้องยืนยันก่อนเผยแพร่

ตรวจหน้าที่ใช้งานจริงแล้ว ยังต้องขอ URL ต้นทางพร้อมเงื่อนไขการใช้ หรือหลักฐานจากเจ้าของไฟล์สำหรับภาพต่อไปนี้ หากหาไม่ได้ให้เปลี่ยนภาพก่อนเปิดเว็บ

- ปกบทความและการ์ดแนะนำ `article-notes-warm.jpg`, `article-2.jpg`, `article-3.jpg`
- ภาพในบทความ `hero-botanical-scent.jpg`, `article-safety-warm.jpg`
- เกี่ยวกับเราและแบบสำรวจ `article-home-warm.jpg` และภาพหนังสือ `article-3.jpg`
- ภาพเชิญทำแบบสำรวจหน้าแรก `workshop-table-warm.jpg`
- ตรวจต้นทางของภาพเปิด `public/story/hero.webp` และ `public/story/cozy.webp` เพิ่มเติม

## ทะเบียนไฟล์

| ไฟล์                                             | ใช้ในเว็บ                                    |
| ----------------------------------------------- | ------------------------------------------ |
| `hero-botanical-scent.jpg`                      | ทะเบียนภาพ hero slide 1                     |
| `hero-slide-2.jpg`                              | ทะเบียนภาพ hero slide 2                     |
| `hero-slide-3.jpg`                              | ทะเบียนภาพ hero slide 3                     |
| `hero-warm-botanical-table.jpg`                 | อยู่ในโฟลเดอร์ ไม่ได้ถูกอ้างใน `src/lib/media.ts` |
| `scent-citrus-warm.jpg`                         | อยู่ในโฟลเดอร์ ไม่ได้ถูกอ้าง                      |
| `scent-citrus.jpg`                              | ตระกูลส้ม                                    |
| `scent-floral-warm.jpg`                         | ตระกูลดอกไม้                                 |
| `scent-floral.jpg`                              | อยู่ในโฟลเดอร์ ไม่ได้ถูกอ้าง                      |
| `scent-woody.jpg`                               | ตระกูลไม้                                    |
| `scent-woody-warm.jpg`                          | อยู่ในโฟลเดอร์ ไม่ได้ถูกอ้าง                      |
| `scent-herbal.jpg`                              | ตระกูลสมุนไพร                                |
| `article-notes-warm.jpg`                        | ปกบทความโน้ตกลิ่น                             |
| `article-1.jpg`                                 | อยู่ในโฟลเดอร์ ไม่ได้ถูกอ้าง                      |
| `article-2.jpg`                                 | ปกบทความน้ำมันหอมระเหยกับหัวน้ำหอม              |
| `article-3.jpg`                                 | ปกบทความมุมอ่านหนังสือ                         |
| `article-home-warm.jpg`                         | หน้าเกี่ยวกับเราและภาพในบทความมุมอ่านหนังสือ       |
| `article-home-light.jpg`                        | อยู่ในโฟลเดอร์ ไม่ได้ถูกอ้าง                      |
| `article-safety-warm.jpg`                       | ภาพเก้าอี้ในบทความมุมอ่านหนังสือ                  |
| `article-4.jpg` `article-5.jpg` `article-6.jpg` | อยู่ในโฟลเดอร์ ไม่ได้ถูกอ้าง                      |
| `workshop-table-warm.jpg`                       | ภาพเชิญทำแบบสำรวจหน้าแรก                     |
| `workshop-table.jpg`                            | อยู่ในโฟลเดอร์ ไม่ได้ถูกอ้าง                      |

วิดีโอฮีโร่ก็ไม่มีชื่อผู้ถ่ายใน metadata เช่นกัน (`hero-morning-leaves.mp4` มีแค่เวลาสร้างไฟล์ปี 2020) จึงไม่ได้ใส่ชื่อช่างภาพให้วิดีโอ

ถ้าเจ้าของภาพยืนยันแหล่งที่มาภายหลัง ให้แก้ `credit` ใน `src/lib/media.ts` เป็นชื่อจริงและหน้าแหล่งที่มา อย่าใส่ชื่อที่ยังไม่มีหลักฐาน

## ปกบทความใหม่ 14 ธันวาคม 2026

ภาพทั้งสามสร้างจากคำบรรยายด้วย OpenAI ImageGen สำหรับ Homdee Stories โดยตรง ไม่มีภาพต้นแบบจากบุคคลที่สาม บันทึกเป็น WebP ขนาด 1536 × 1024 ใน `public/images/editorial`

| ไฟล์                       | ใช้ในเว็บ              |
| ------------------------- | -------------------- |
| `article-shared-tea.webp` | บทความพื้นที่ส่วนรวมในบ้าน |
| `article-family.webp`     | บทความเด็กและสัตว์เลี้ยง  |
| `article-label.webp`      | บทความการอ่านฉลาก     |

## Botanical index

public/story/{citrus,floral,woody,herbal}.webp — Original AI-generated botanical illustrations (OpenAI ImageGen), cropped and encoded as WebP for Homdee Stories.

## บรรยากาศเวิร์กช็อป (หน้าแรก)

ภาพทั้งสามสร้างด้วย AI (Gemini image generation) สำหรับ Homdee Stories เพื่อสื่อบรรยากาศกิจกรรมเรียนรู้กลิ่นธรรมชาติร่วมกัน โดยไม่มีสินค้า ขวด โลโก้ หรือเครื่องหมายการค้าของบุคคลที่สาม บันทึกเป็น WebP ใน `public/story`

| ไฟล์                      | ใช้ในเว็บ                       |
| ------------------------ | ----------------------------- |
| `community-table.webp`   | ภาพหลักมุมกว้างผู้เข้าร่วมล้อมโต๊ะไม้   |
| `community-moments.webp` | ภาพบรรยากาศการดมกลิ่นและจดบันทึก  |
| `community-hands.webp`   | ภาพมือปอกผิวส้มและวัตถุดิบพฤกษศาสตร์ |
