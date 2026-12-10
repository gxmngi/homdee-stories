import { PILLAR_LABELS } from "@/lib/article-types";
import { getArticleBySlug } from "@/lib/mdx";
import { renderOgImage, ogSize } from "@/lib/og-card";

export const alt = "ปกบทความจากหอมดี มีเรื่องเล่า";
export const size = ogSize;
export const contentType = "image/png";

export default async function ArticleOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  const title = article?.title ?? "ไม่พบบทความ";
  const kicker = article ? PILLAR_LABELS[article.pillar].series : "หอมดี มีเรื่องเล่า";
  return renderOgImage(title, kicker);
}
