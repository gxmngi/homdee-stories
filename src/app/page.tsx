import { HomeEditorial } from "@/components/home/HomeEditorial";
import { getAllArticles } from "@/lib/mdx";
import { buildPageMetadata, SITE_CONFIG } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "หอมดี มีเรื่องเล่า — คลังความรู้เรื่องกลิ่นจากพืช",
  description: SITE_CONFIG.tagline,
  path: "/",
  absolute: true,
});

export default function HomePage() {
  const articles = getAllArticles();
  return <HomeEditorial articles={articles} />;
}
