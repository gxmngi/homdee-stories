import { Suspense } from "react";
import Link from "@/components/ui/NavigationLink";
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
    <Container className="py-6 pb-20 space-y-10 sm:py-8 sm:pb-24">
      <nav aria-label="เส้นทางหน้า" className="text-[0.8125rem] text-[#5E5951]">
        <Link href="/" className="transition-colors hover:text-[#191816]">
          หน้าแรก
        </Link>
        <span aria-hidden="true" className="mx-2 text-[#D6D0C4]">
          /
        </span>
        <span className="text-[#191816]">คลังเรื่องเล่า</span>
      </nav>

      <header className="mx-auto max-w-2xl space-y-3.5 text-center">
        <h1 className="font-serif text-[2.125rem] font-normal leading-[1.36] text-[#191816] text-balance sm:text-[2.5rem]">
          <MaskedTextReveal immediate>คลังเรื่องเล่า</MaskedTextReveal>
        </h1>
        <p className="text-[1.125rem] font-normal leading-[1.85] text-[#4A4640]">
          บทความความรู้เรื่องกลิ่นจากพืชธรรมชาติ การจัดบรรยากาศบ้าน และข้อควรระวังสำหรับทุกช่วงวัย
          เลือกอ่านตามซีรีส์หรือค้นหาเรื่องที่คุณสนใจได้ด้านล่าง
        </p>
      </header>

      <Suspense
        fallback={
          <div className="border-y border-[var(--color-border-subtle)] py-12 text-center text-[color:var(--color-text-secondary)]">
            กำลังจัดเรียงคลังเรื่องเล่า...
          </div>
        }
      >
        <ArticlesBrowser articles={articles} />
      </Suspense>
    </Container>
  );
}
