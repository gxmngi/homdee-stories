export const ARTICLE_PILLARS = [
  "scent-knowledge",
  "everyday-lifestyle",
  "myth-safety",
] as const;

export type ArticlePillar = (typeof ARTICLE_PILLARS)[number];

export const PILLAR_LABELS: Record<
  ArticlePillar,
  { th: string; series: string; en: string; description: string }
> = {
  "scent-knowledge": {
    th: "รู้จักกลิ่น",
    series: "กลิ่นเล่าเรื่อง",
    en: "Scent Knowledge",
    description: "พื้นฐานพฤกษศาสตร์ โครงสร้างโน้ตกลิ่น 4 โทนกลิ่นหลัก และความต่างของกลิ่นธรรมชาติ",
  },
  "everyday-lifestyle": {
    th: "กลิ่นกับบ้าน",
    series: "บ้านหอมอย่างเข้าใจ",
    en: "Everyday Lifestyle",
    description: "การจัดมุมพักผ่อน 5 นาที การจัดบรรยากาศบ้าน และมารยาทการใช้กลิ่นร่วมกับคนในบ้าน",
  },
  "myth-safety": {
    th: "ข้อควรระวัง",
    series: "จริงหรือมั่วเกี่ยวกับกลิ่น",
    en: "Myth & Safety",
    description: "เช็กความเข้าใจผิด วิธีอ่านฉลาก และข้อควรระวังสำหรับเด็กเล็ก ผู้สูงอายุ และสัตว์เลี้ยง",
  },
};

export interface ArticleFrontmatter {
  title: string;
  slug: string;
  pillar: ArticlePillar;
  excerpt: string;
  publishedAt: string;
  updatedAt?: string;
  author: string;
  tags: string[];
  contentId: string;
  safetyNote: string;
  featured?: boolean;
  readingMinutes?: number;
}

export interface ArticleSummary extends ArticleFrontmatter {
  readingMinutes: number;
  readingTimeLabel: string;
}

export interface ArticleDocument extends ArticleSummary {
  content: string;
}
