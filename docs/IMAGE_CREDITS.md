# เครดิตภาพในที่เก็บนี้

ตรวจไฟล์ใน `public/images/editorial` เมื่อ 10 ธันวาคม 2026

ทุกไฟล์ `.jpg` มีเฉพาะโปรไฟล์สี sRGB (ข้อความลิขสิทธิ์ของโปรไฟล์คือ Hewlett-Packard / IEC ไม่ใช่ชื่อช่างภาพ) ไม่มี EXIF ของผู้ถ่าย กล้อง ลิขสิทธิ์ หรือ URL ต้นทาง

ป้ายเดิม `Unsplash Editorial` และข้อความบนหน้าบทความที่ว่า “ภาพถ่ายโดย คลังภาพบรรณาธิการ หอมดี มีเรื่องเล่า” จึงไม่ตรงกับไฟล์ เว็บไซต์จึงใช้ข้อความเดียวกันทุกภาพ:

**ไม่ทราบช่างภาพหรือแหล่งที่มา (ไฟล์ไม่มีข้อมูลผู้ถ่าย)**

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
| `article-home-warm.jpg`                         | ปกบทความบ้านหลายวัย                          |
| `article-home-light.jpg`                        | อยู่ในโฟลเดอร์ ไม่ได้ถูกอ้าง                      |
| `article-safety-warm.jpg`                       | ปกบทความเด็กและสัตว์เลี้ยง                      |
| `article-4.jpg` `article-5.jpg` `article-6.jpg` | อยู่ในโฟลเดอร์ ไม่ได้ถูกอ้าง                      |
| `workshop-table-warm.jpg`                       | ภาพกิจกรรม (ซ่อนพร้อมเวิร์กช็อป)                 |
| `workshop-table.jpg`                            | อยู่ในโฟลเดอร์ ไม่ได้ถูกอ้าง                      |

วิดีโอฮีโร่ก็ไม่มีชื่อผู้ถ่ายใน metadata เช่นกัน (`hero-morning-leaves.mp4` มีแค่เวลาสร้างไฟล์ปี 2020) จึงไม่ได้ใส่ชื่อช่างภาพให้วิดีโอ

ถ้าเจ้าของภาพยืนยันแหล่งที่มาภายหลัง ให้แก้ `credit` ใน `src/lib/media.ts` เป็นชื่อจริงและหน้าแหล่งที่มา อย่าใส่ชื่อที่ยังไม่มีหลักฐาน

## Botanical index

public/story/{citrus,floral,woody,herbal}.webp — Original AI-generated botanical illustrations (OpenAI ImageGen), cropped and encoded as WebP for Homdee Stories.
