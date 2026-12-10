import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import {
  ARTICLE_PILLARS,
  PILLAR_LABELS,
  type ArticleDocument,
  type ArticleFrontmatter,
  type ArticlePillar,
  type ArticleSummary,
} from "@/lib/article-types";

export {
  ARTICLE_PILLARS,
  PILLAR_LABELS,
  type ArticleDocument,
  type ArticleFrontmatter,
  type ArticlePillar,
  type ArticleSummary,
};

const ARTICLES_ROOT = path.join(process.cwd(), "content", "articles");

/**
 * Estimates Thai + English reading time.
 * Thai text lacks word spaces, so Thai characters are counted (~650 chars/min)
 * alongside Latin words (~200 words/min).
 */
export function estimateThaiReadingMinutes(markdown: string): number {
  const plainText = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*_`[\]()-]/g, " ")
    .trim();

  const thaiChars = (plainText.match(/[\u0E00-\u0E7F]/g) ?? []).length;
  const latinWords = (plainText.match(/[A-Za-z0-9]+/g) ?? []).length;

  const minutes = thaiChars / 650 + latinWords / 200;
  return Math.max(1, Math.ceil(minutes));
}

function readArticleFile(pillar: ArticlePillar, fileName: string): ArticleDocument {
  const fullPath = path.join(ARTICLES_ROOT, pillar, fileName);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);

  const frontmatter = data as Partial<ArticleFrontmatter>;
  const slug = frontmatter.slug ?? fileName.replace(/\.mdx?$/, "");
  const readingMinutes =
    typeof frontmatter.readingMinutes === "number" && frontmatter.readingMinutes > 0
      ? frontmatter.readingMinutes
      : estimateThaiReadingMinutes(content);

  return {
    title: frontmatter.title ?? slug,
    slug,
    pillar: frontmatter.pillar ?? pillar,
    excerpt: frontmatter.excerpt ?? "",
    publishedAt: frontmatter.publishedAt ?? "",
    updatedAt: frontmatter.updatedAt,
    author: frontmatter.author ?? "ทีมบรรณาธิการ หอมดี มีเรื่องเล่า",
    tags: Array.isArray(frontmatter.tags) ? frontmatter.tags : [],
    contentId: frontmatter.contentId ?? `ART-${slug.toUpperCase()}`,
    safetyNote:
      frontmatter.safetyNote ??
      "บทความนี้จัดทำขึ้นเพื่อให้ความรู้ด้านกลิ่นและการจัดบรรยากาศเท่านั้น ไม่ใช่คำแนะนำทางการแพทย์",
    featured: Boolean(frontmatter.featured),
    readingMinutes,
    readingTimeLabel: `อ่าน ${readingMinutes} นาที`,
    content,
  };
}

export function getRelatedArticles(
  currentSlug: string,
  pillar: ArticlePillar,
  limit = 2
): ArticleSummary[] {
  const all = getAllArticles().filter((article) => article.slug !== currentSlug);
  const samePillar = all.filter((article) => article.pillar === pillar);
  const others = all.filter((article) => article.pillar !== pillar);
  return [...samePillar, ...others].slice(0, limit);
}

export function getAllArticles(): ArticleSummary[] {
  const articles: ArticleSummary[] = [];

  for (const pillar of ARTICLE_PILLARS) {
    const dirPath = path.join(ARTICLES_ROOT, pillar);
    if (!fs.existsSync(dirPath)) continue;

    const files = fs
      .readdirSync(dirPath)
      .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

    for (const file of files) {
      const { content: _content, ...summary } = readArticleFile(pillar, file);
      void _content;
      articles.push(summary);
    }
  }

  return articles.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getArticlesByPillar(pillar: ArticlePillar): ArticleSummary[] {
  return getAllArticles().filter((article) => article.pillar === pillar);
}

export function getArticleBySlug(slug: string): ArticleDocument | null {
  for (const pillar of ARTICLE_PILLARS) {
    const dirPath = path.join(ARTICLES_ROOT, pillar);
    if (!fs.existsSync(dirPath)) continue;

    const files = fs
      .readdirSync(dirPath)
      .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

    for (const file of files) {
      const doc = readArticleFile(pillar, file);
      if (doc.slug === slug) {
        return doc;
      }
    }
  }

  return null;
}
