# หอมดี มีเรื่องเล่า — บันทึกการปรับจังหวะและน้ำหนักภาพ

## สิ่งที่ตรวจพบและเกณฑ์ตรวจซ้ำ

| จุดตรวจ                           | สิ่งที่พบ                                          | สิ่งที่ควรเห็นหลังปรับ                                                                                       |
| -------------------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| เปิดหน้าแรก                        | ปุ่มอ่านและ Quiz เคยเริ่มจากความทึบ 35%              | ปุ่มทั้งคู่ชัดและกดได้ทันที ชื่อไทยขึ้นทีละบรรทัดห่างกัน 170ms แสงค่อย ๆ เปิดบนผิวเทียนภายใน 1.65 วินาที                      |
| เมนูมือถือ                          | แผง ลิงก์ และกิ่งไม้เคลื่อนพร้อมกันคนละจังหวะ            | แผงเปิดครั้งเดียว อ่านและกดลิงก์ได้ทันที                                                                        |
| สารบัญและอ่านต่อ                    | จอ 390px วัดขอบซ้ายของเนื้อหาได้ 0px                | ขอบ 16px และยังมีสองคอลัมน์บนมือถือ สี่คอลัมน์บนเดสก์ท็อป รูปพืชค่อย ๆ เข้าที่เมื่อเลื่อนผ่านในเบราว์เซอร์ที่รองรับ view timeline |
| เรื่องเล่าจากบ้าน                    | ตัวเลขเปลี่ยนแต่เส้นเดิมไม่บอกตำแหน่ง ข้อความเลื่อนขึ้นทุกทิศ | เส้นแสดงสัดส่วน 1/3 ถึง 3/3 ข้อความเข้าจากด้านเดียวกับภาพ ตรวจทั้งการคลิกและปุ่มลูกศร                                |
| คลัง เรื่องที่บันทึก และเรื่องที่เกี่ยวข้อง    | การเล็งด้วยเมาส์กับการใช้ Tab ให้น้ำหนักภาพต่างกัน       | ชื่อมีเส้นใต้พร้อมสีอำพันเมื่อชี้หรือโฟกัสลิงก์ ภาพตอบสนองทั้งสองวิธี ปุ่มเก็บแยกจากลิงก์เปิดเรื่อง                               |
| บทความ                           | สีหัวเรื่อง เชิงอรรถ และเส้นคั่นเขียนแยกหลายค่า          | ใช้สีจากระบบเดียวกัน หัวข้อที่เปิดผ่านลิงก์สารบัญมีสีบอกตำแหน่งเมื่อเป็นเป้าหมาย h2 หรือ h3                                |
| Quiz                             | ภาพเก่าเริ่มหายก่อนภาพใหม่พร้อม                      | คำถามไปต่อได้ทันที ภาพเดิมอยู่จนภาพใหม่พร้อมและเปลี่ยนเสร็จ ลองตอบเร็วและย้อนข้อ                                     |
| เกี่ยวกับเรา ความเป็นส่วนตัว และท้ายเว็บ | หัวข้อย่อยและลิงก์ต้องแยกจากย่อหน้ายาวได้               | เพิ่มน้ำหนักหัวข้อย่อยและเส้นใต้ลิงก์เมนูท้ายเว็บเมื่อโฟกัส คงความนิ่งของเนื้อหาอ่านยาว                                     |

## ที่มาของการตัดสินใจ

เปิดดูหน้าเดโมจริงที่ความกว้าง 820px

- [choroo.webflow.io](https://choroo.webflow.io) ช่วงต้นเห็นแถบนำทางก่อน แล้วพาดหัวสองบรรทัดและภาพทางขวาจึงครบ ใช้จังหวะกับชื่อไทยทั้งบรรทัดเพื่อรักษาสระและวรรณยุกต์
- [aroma-studio.webflow.io](https://aroma-studio.webflow.io) แสงขาวนุ่มบนแก้วเทียนและพื้นสีอ่อน ใช้เป็นแนวทางเลือกความเข้มของแสงบนภาพเดิม
- [invaro.webflow.io](https://invaro.webflow.io) ข้อความสว่างเด่นบนภาพห้องสีเข้ม เก็บพื้นที่อ่านของแบนเนอร์ไว้ด้านที่มืดที่สุด

แหล่งที่ตรวจได้ผ่านเนื้อหาหน้าเว็บ ใช้ประกอบการคัดแนวทาง การเข้าถึงหน้าเว็บไม่ได้ยืนยันว่าได้ดูวิดีโอทุกชิ้น

- กริดและตัวอักษร [httpster.net/type/magazine](https://httpster.net/type/magazine/) · [siteinspire.com/websites/category/typographic](https://www.siteinspire.com/websites/category/typographic) · [siteinspire.com/website/10454-stripe-press](https://www.siteinspire.com/website/10454-stripe-press) · [regards.design](https://www.regards.design) · [press.stripe.com](https://press.stripe.com)
- การเปิดหน้าและการเลื่อน [landing.love/section/hero](https://www.landing.love/section/hero/) · [landing.love/effect/loading](https://www.landing.love/effect/loading/) · [awwwards.com/websites/animation](https://www.awwwards.com/websites/animation/) · [recent.design](https://recent.design) · [Scrolltide](https://www.scrolltide.co/)
- แบรนด์ [hermes.com](https://www.hermes.com) · [aman.com](https://www.aman.com) · [audemarspiguet.com](https://www.audemarspiguet.com) · [bang-olufsen.com](https://www.bang-olufsen.com) · [porsche.com](https://www.porsche.com) · [rolls-roycemotorcars.com](https://www.rolls-roycemotorcars.com) · [aesop.com](https://www.aesop.com) · [patek.com](https://www.patek.com) · [rolex.com](https://www.rolex.com)
- เครื่องมือ [skillsdirectory.com](https://skillsdirectory.com) · [skills.sh](https://skills.sh) · [GSAP Skills](https://github.com/greensock/gsap-skills) · [ScrollCraft](https://www.youtube.com/watch?v=QUI6Ug4cHnE) · [MotionSites](https://github.com/Motionsites-AI/claude-skill) · [Luxury Web Index](https://nakadadesign.com/vi/stories/luxury-web-index-2026)

ใช้ CSS และ Motion ที่โครงการมีอยู่แล้ว การเลื่อนยังอยู่ในการควบคุมของผู้อ่าน ไม่มีการล็อกหน้าจอรอแอนิเมชัน ไม่มีไลบรารีใหม่

เปิดไม่ได้หรือยืนยันภาพเคลื่อนไหวจากต้นทางไม่ได้ในรอบนี้ [pin.it/4VvHLG5Fk](https://pin.it/4VvHLG5Fk) · [cartier.com](https://www.cartier.com) · [recordmee.com](https://recordmee.com) · [3d.site.recordmee.com](https://3d.site.recordmee.com) · [himanshubuildss](https://x.com/himanshubuildss/status/2130973175739756574) · [zeuuss_01](https://x.com/zeuuss_01/status/2068096641450602887) · [monokern](https://x.com/monokern/status/2073722274348195972) · [AiWithAyesha](https://x.com/AiWithAyesha/status/2091489546504634815) · [Ethanm876](https://x.com/Ethanm876/status/2132492570114630126) · [RealMarvelX](https://x.com/RealMarvelX/status/2132421228430245901) ใช้ภาพ Nestora ที่แนบมาในแชตเป็นข้อมูลประกอบ

## ผลตรวจในเครื่อง

- ทดสอบหน้าแรกที่ 360×800, 390×844 และ 1280×800 ตรวจคลัง เรื่องที่บันทึก บทความตัวอย่าง เกี่ยวกับเรา นโยบายความเป็นส่วนตัวและ Quiz ที่สองขนาดหลัง ไม่พบความกว้างเอกสารเกินพื้นที่จอในหน้าที่วัด
- กดเรื่องที่สองแล้วใช้ลูกศรขวาไปถึงเรื่องที่สาม ทำ Quiz ห้าข้อได้ผล Fresh
- เบราว์เซอร์ทดสอบแสดงผลแบบลดการเคลื่อนไหว ภาพแรกมีระยะเวลาแอนิเมชัน 0s ทดสอบ CSS ช่วงเปิดแยกในหน้าชั่วคราว เห็นภาพย่อจากสเกลประมาณ 1.035 ลงสู่ขนาดจริง ปุ่มคงตำแหน่งเดิม ลบหน้าทดสอบแล้ว
- ยังไม่ได้ทดสอบบนโทรศัพท์จริง เครือข่ายช้าจำลอง หรือเก็บตัวเลขเฟรมเรต ไม่มีข้อมูลพฤติกรรมผู้อ่านจริงสำหรับสรุปผลต่อการคลิกหรือการอ่านจบ
