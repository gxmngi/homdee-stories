/**
 * Editorial photography. Every file is a self-hosted Pexels photo.
 * Credits are the photographer and the Pexels page, not the brand's own camera.
 * No bottles, logos, or perfume products.
 */

export interface EditorialPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  credit: string;
  sourceUrl: string;
  objectPosition?: string;
}

export const EDITORIAL_PHOTOS = {
  hero: {
    id: "hero-hands-citrus",
    src: "/images/editorial/hero-hands-citrus.jpg",
    alt: "มือสองข้างปอกเปลือกส้มในแสงข้าง พื้นหลังมืด",
    caption: "มือปอกเปลือกส้มในแสงข้าง",
    credit: "Alicia Christin Gerald / Pexels",
    sourceUrl: "https://www.pexels.com/photo/close-up-of-hands-peeling-a-fresh-orange-38490732/",
    objectPosition: "72% center",
  },
  scentCitrus: {
    id: "family-kaffir-leaf",
    src: "/images/editorial/family-kaffir-leaf.jpg",
    alt: "ใบมะกรูดแห้งกองซ้อนกัน เห็นเส้นใบและรอยขาด",
    caption: "ใบมะกรูดแห้ง",
    credit: "Eva Bronzini / Pexels",
    sourceUrl: "https://www.pexels.com/photo/brown-and-green-dried-leaves-in-close-up-photography-6087393/",
  },
  scentFloral: {
    id: "family-jasmine",
    src: "/images/editorial/family-jasmine.jpg",
    alt: "ดอกมะลิสีขาวสองดอกกับใบเขียวในแสงธรรมชาติ",
    caption: "ดอกมะลิ",
    credit: "Jahra Tasfia Reza / Pexels",
    sourceUrl: "https://www.pexels.com/photo/white-jasmine-flower-in-natural-setting-36047763/",
    objectPosition: "center 40%",
  },
  scentWoody: {
    id: "family-wood",
    src: "/images/editorial/family-wood.jpg",
    alt: "ผิวไม้โทนอำพัน เห็นเสี้ยนโค้งเป็นคลื่น",
    caption: "เสี้ยนไม้",
    credit: "Sílvia Castro / Pexels",
    sourceUrl: "https://www.pexels.com/photo/close-up-of-wood-grain-texture-in-natural-light-38359509/",
  },
  scentHerbal: {
    id: "family-lemongrass",
    src: "/images/editorial/family-lemongrass.jpg",
    alt: "มัดตะไคร้สดหลายกำเรียงกัน มัดด้วยเชือก",
    caption: "ตะไคร้มัดจากตลาด",
    credit: "Yauheni Burak / Pexels",
    sourceUrl: "https://www.pexels.com/photo/fresh-lemongrass-stalks-bunched-in-bali-market-41283931/",
  },
  article1: {
    id: "article-dried-jasmine",
    src: "/images/editorial/article-dried-jasmine.jpg",
    alt: "ดอกมะลิแห้งกองเต็มเฟรม กลีบสีครีมและน้ำตาล",
    caption: "ดอกมะลิแห้ง",
    credit: "Eva Bronzini / Pexels",
    sourceUrl: "https://www.pexels.com/photo/a-pile-of-loose-jasmine-tea-leaves-5988043/",
  },
  article2: {
    id: "article-pandan",
    src: "/images/editorial/article-pandan.jpg",
    alt: "ใบเตยสดเรียงขนาน มีหยดน้ำบนผิวใบ",
    caption: "ใบเตย",
    credit: "James Sebastian / Pexels",
    sourceUrl: "https://www.pexels.com/photo/green-pandan-leaves-with-water-droplets-5857656/",
  },
  article3: {
    id: "article-linen-window",
    src: "/images/editorial/article-linen-window.jpg",
    alt: "ผ้าลินินสีครีมห้อยข้างวงกบหน้าต่างไม้",
    caption: "ผ้าลินินข้างหน้าต่างไม้",
    credit: "H&CO / Pexels",
    sourceUrl: "https://www.pexels.com/photo/white-textile-near-brown-wooden-framed-glass-window-7467303/",
  },
  article4: {
    id: "article-lemongrass-floor",
    src: "/images/editorial/article-lemongrass-floor.jpg",
    alt: "มัดตะไคร้วางบนพื้นกระเบื้องลาย",
    caption: "ตะไคร้บนพื้นกระเบื้อง",
    credit: "nhavantuonglai / Pexels",
    sourceUrl: "https://www.pexels.com/photo/fresh-lemongrass-bundle-on-decorated-floor-39500316/",
  },
  article5: {
    id: "article-ceramic-bowl",
    src: "/images/editorial/article-ceramic-bowl.jpg",
    alt: "ถ้วยเซรามิกสีเข้มใสวางบนผ้าลินิน ไม่มีตรา",
    caption: "ถ้วยเซรามิกบนผ้าลินิน",
    credit: "Eva Bronzini / Pexels",
    sourceUrl: "https://www.pexels.com/photo/close-up-shot-of-a-bowl-6945200/",
    objectPosition: "center 70%",
  },
  article6: {
    id: "article-notebook-leaf",
    src: "/images/editorial/article-notebook-leaf.jpg",
    alt: "สมุดเปิดหน้าว่างกับใบไม้แห้งหนึ่งใบ บนโต๊ะไม้",
    caption: "สมุดกับใบไม้แห้ง ไม่มีฉลากสินค้าในภาพ",
    credit: "Jessika Arraes / Pexels",
    sourceUrl: "https://www.pexels.com/photo/brown-dried-leaf-on-white-book-page-13682422/",
  },
  about: {
    id: "about-hands-window",
    src: "/images/editorial/about-hands-window.jpg",
    alt: "มือจัดเสาวรสในตะกร้า ข้างหน้าต่างที่มีแสงธรรมชาติ",
    caption: "มือข้างหน้าต่าง",
    credit: "Any Lane / Pexels",
    sourceUrl: "https://www.pexels.com/photo/woman-separating-flesh-of-passion-fruit-5945950/",
  },
  workshopTable: {
    id: "workshop-table-paused",
    src: "/images/editorial/about-hands-window.jpg",
    alt: "มือจัดเสาวรสในตะกร้า ข้างหน้าต่างที่มีแสงธรรมชาติ",
    caption: "มือข้างหน้าต่าง",
    credit: "Any Lane / Pexels",
    sourceUrl: "https://www.pexels.com/photo/woman-separating-flesh-of-passion-fruit-5945950/",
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
