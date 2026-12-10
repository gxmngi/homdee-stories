/**
 * Botanical photography used on the site.
 * Files in public/images/editorial have no photographer, copyright, or source URL
 * in EXIF (only a generic sRGB profile). The old label "Unsplash Editorial" was
 * not a real credit. See docs/IMAGE_CREDITS.md.
 */

export const UNKNOWN_PHOTO_CREDIT =
  "ไม่ทราบช่างภาพหรือแหล่งที่มา (ไฟล์ไม่มีข้อมูลผู้ถ่าย)";

export interface EditorialPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  credit: string;
}

export const EDITORIAL_PHOTOS = {
  heroSlide1: {
    id: "hero-botanical-scent",
    src: "/images/editorial/hero-botanical-scent.jpg",
    alt: "ช่อดอกลาเวนเดอร์สดมัดเชือกวางบนผ้าลินินทอมือสีนวลในแสงแดดธรรมชาติอุ่นๆ",
    caption: "ช่อดอกลาเวนเดอร์ธรรมชาติบนผ้าลินินทอมือในแสงยามเช้า",
    credit: UNKNOWN_PHOTO_CREDIT,
  },
  heroSlide2: {
    id: "hero-citrus-window",
    src: "/images/editorial/hero-slide-2.jpg",
    alt: "ส้มและพฤกษศาสตร์ธรรมชาติในแสงแดดอุ่นริมหน้าต่าง",
    caption: "กลิ่นส้มและพฤกษศาสตร์ธรรมชาติริมหน้าต่างแสงอุ่น",
    credit: UNKNOWN_PHOTO_CREDIT,
  },
  heroSlide3: {
    id: "hero-workshop-craft",
    src: "/images/editorial/hero-slide-3.jpg",
    alt: "บรรยากาศเวิร์กช็อปและพื้นผิวธรรมชาติสำหรับกิจกรรม Discover Your Scent",
    caption: "พื้นผิวธรรมชาติและบรรยากาศเวิร์กช็อป Discover Your Scent",
    credit: UNKNOWN_PHOTO_CREDIT,
  },
  scentCitrus: {
    id: "scent-citrus-warm",
    src: "/images/editorial/scent-citrus-warm.jpg",
    alt: "ส้มและเลมอนสดวางในชามเซรามิกริมหน้าต่างไม้ในแสงแดดอุ่น",
    caption: "Citrus & Fresh — เปลือกผลไม้ซิตรัสที่ให้ความโปร่งสว่าง",
    credit: UNKNOWN_PHOTO_CREDIT,
  },
  scentFloral: {
    id: "scent-floral-warm",
    src: "/images/editorial/scent-floral-warm.jpg",
    alt: "ช่อดอกคาโมมายล์แห้งและใบสมุนไพรธรรมชาติในแสงแดดอ่อนละมุน",
    caption: "Floral & Soft — กลีบดอกไม้ธรรมชาติที่นุ่มนวลและอ่อนโยน",
    credit: UNKNOWN_PHOTO_CREDIT,
  },
  scentWoody: {
    id: "scent-woody-warm",
    src: "/images/editorial/scent-woody.jpg",
    alt: "แก่นไม้และเปลือกไม้ธรรมชาติในแสงแดดอุ่นละมุน",
    caption: "Woody & Resin — แก่นไม้และเปลือกไม้ที่ให้ความรู้สึกสงบมั่นคง",
    credit: UNKNOWN_PHOTO_CREDIT,
  },
  scentHerbal: {
    id: "scent-herbal-warm",
    src: "/images/editorial/scent-herbal.jpg",
    alt: "กิ่งใบยูคาลิปตัสสด ผ้าลินินทอมือ และเชือกป่านบนโต๊ะไม้เก่าในแสงธรรมชาติ",
    caption: "Herbal & Mint — ใบสมุนไพรสดที่โปร่งเย็นและสะอาดตา",
    credit: UNKNOWN_PHOTO_CREDIT,
  },
  article1: {
    id: "article-notes-warm",
    src: "/images/editorial/article-notes-warm.jpg",
    alt: "ส้มสดผ่าครึ่งวางบนแผ่นไม้ธรรมชาติในแสงแดดอ่อนละมุน",
    caption: "โครงสร้างโน้ตกลิ่น ต้น–กลาง–ฐาน จากส่วนต่างๆ ของพืชธรรมชาติ",
    credit: UNKNOWN_PHOTO_CREDIT,
  },
  article2: {
    id: "article-2",
    src: "/images/editorial/article-2.jpg",
    alt: "กิ่งใบมะกอกและสมุนไพรธรรมชาติภายใต้แสงแดดอ่อนละมุน",
    caption: "ความแตกต่างของที่มาของกลิ่นจากพืชธรรมชาติแท้กับกลิ่นสังเคราะห์",
    credit: UNKNOWN_PHOTO_CREDIT,
  },
  article3: {
    id: "article-3",
    src: "/images/editorial/article-3.jpg",
    alt: "หนังสือปกผ้าวางริมหน้าต่างไม้เก่าที่มองเห็นกิ่งไม้เขียวด้านนอก",
    caption: "มุมอ่านหนังสือริมหน้าต่างที่มีแสงธรรมชาติและอากาศถ่ายเท",
    credit: UNKNOWN_PHOTO_CREDIT,
  },
  article4: {
    id: "article-shared-warm",
    src: "/images/editorial/article-home-warm.jpg",
    alt: "พื้นที่ส่วนรวมในบ้านแสงอุ่นพร้อมกิ่งไม้และบรรยากาศสงบสำหรับทุกวัย",
    caption: "พื้นที่ส่วนรวมในบ้านที่เปิดรับแสงและบรรยากาศสงบสำหรับทุกวัย",
    credit: UNKNOWN_PHOTO_CREDIT,
  },
  article5: {
    id: "article-safety-warm",
    src: "/images/editorial/article-safety-warm.jpg",
    alt: "เก้าอี้ไม้ธรรมชาติแกะสลักในมุมบ้านที่มีแสงแดดอุ่นส่องผ่าน",
    caption: "พื้นที่บ้านที่โปร่งสบายและปลอดภัยสำหรับเด็กเล็กและสัตว์เลี้ยง",
    credit: UNKNOWN_PHOTO_CREDIT,
  },
  article6: {
    id: "article-label-warm",
    src: "/images/editorial/article-6.jpg",
    alt: "การสังเกตชื่อพฤกษศาสตร์และข้อมูลบนฉลากก่อนเลือกกลิ่นเข้าบ้าน",
    caption: "การสังเกตชื่อพฤกษศาสตร์และข้อมูลบนฉลากก่อนเลือกกลิ่นเข้าบ้าน",
    credit: UNKNOWN_PHOTO_CREDIT,
  },
  workshopTable: {
    id: "workshop-table-warm",
    src: "/images/editorial/workshop-table-warm.jpg",
    alt: "ชามเซรามิกงานคราฟต์โทนสีเขียวมะกอกและดินเผาบนโต๊ะไม้ลายธรรมชาติ",
    caption: "บรรยากาศโต๊ะกิจกรรม Discover Your Scent สำหรับทดลองดมกลิ่นและทำ Scent Passport",
    credit: UNKNOWN_PHOTO_CREDIT,
  },
} as const satisfies Record<string, EditorialPhoto>;

export const ARTICLE_COVER_MAP: Record<string, EditorialPhoto> = {
  "understanding-natural-scent-notes": EDITORIAL_PHOTOS.article1,
  "essential-oil-vs-fragrance-oil": EDITORIAL_PHOTOS.article2,
  "afternoon-reading-corner-atmosphere": EDITORIAL_PHOTOS.article3,
  "shared-home-scent-etiquette": EDITORIAL_PHOTOS.article4,
  "safety-basics-children-and-pets": EDITORIAL_PHOTOS.article5,
  "reading-scent-labels-before-believing-reviews": EDITORIAL_PHOTOS.article6,
};

export function getArticleCover(slug: string): EditorialPhoto {
  return ARTICLE_COVER_MAP[slug] ?? EDITORIAL_PHOTOS.article1;
}
