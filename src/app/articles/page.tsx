import { HomdeeLoading } from "@/components/ui/HomdeeMark";
import { Suspense } from "react";
import { Container } from "@/components/ui/Container";
import { ArticlesBrowser } from "@/components/sections/ArticlesBrowser";
import { MaskedTextReveal } from "@/components/motion/EditorialMotionPrimitives";
import { getAllArticles, getArticleBySlug } from "@/lib/mdx";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "คลังเรื่องเล่า",
  description:
    "รวมบทความให้ความรู้เรื่องกลิ่นธรรมชาติ การจัดบรรยากาศบ้าน และข้อควรระวังสำหรับเด็ก ผู้สูงอายุ และสัตว์เลี้ยง",
  path: "/articles",
});

export default function ArticlesPage() {
  const articles = getAllArticles().map((article) => {
    const content = getArticleBySlug(article.slug)?.content ?? "";
    const passages = content.split(/(?=<ArticleHeading )/).map((section) => ({
      anchor: section.match(/^<ArticleHeading id="([\w-]+)"/)?.[1],
      text: section
        .replace(/<!--[\s\S]*?-->/g, "")
        .replace(/<[^>]+>/g, " ")
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/[*#_]+/g, "")
        .replace(/\s+/g, " ")
        .trim(),
    }));
    return { ...article, passages };
  });

  return (
    <Container className="archive-page pt-4 pb-20 space-y-4 sm:space-y-6 sm:py-8 sm:pb-24">
      <header>
        <h1 className="archive-heading">
          <MaskedTextReveal immediate>คลังเรื่องเล่า</MaskedTextReveal>
        </h1>
      </header>
      <Suspense
        fallback={
          <div className="story-loading">
            <HomdeeLoading label="กำลังเปิดคลังเรื่องเล่า…" />
          </div>
        }
      >
        <ArticlesBrowser articles={articles} />
      </Suspense>
    </Container>
  );
}
