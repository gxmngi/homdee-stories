import { HomdeeLoading } from "@/components/ui/HomdeeMark";
import { Suspense } from "react";
import { Container } from "@/components/ui/Container";
import { ArticlesBrowser } from "@/components/sections/ArticlesBrowser";
import { MaskedTextReveal } from "@/components/motion/EditorialMotionPrimitives";
import { getAllArticles } from "@/lib/mdx";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "คลังเรื่องเล่า",
  description:
    "รวมบทความให้ความรู้เรื่องกลิ่นธรรมชาติ การจัดบรรยากาศบ้าน และข้อควรระวังสำหรับเด็ก ผู้สูงอายุ และสัตว์เลี้ยง",
  path: "/articles",
});

export default function ArticlesPage() {
  const articles = getAllArticles();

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
