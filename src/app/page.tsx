import { collections } from "@/lib/featured-stories";
import { BotanicalIndex } from "@/components/sections/BotanicalIndex";
import Image from "next/image";
import Link from "@/components/ui/NavigationLink";
import { getAllArticles } from "@/lib/mdx";
import { getArticleCover } from "@/lib/media";
import { ArrowRight } from "lucide-react";
import { ScentMemoryCommunitySection } from "@/components/sections/ScentMemoryCommunitySection";
import { JournalHome, FeaturedStories } from "@/components/sections/JournalHome";
import { buildPageMetadata, SITE_CONFIG } from "@/lib/seo";

const HOME_TITLE = "หอมดี มีเรื่องเล่า (Homdee Stories) — บันทึกกลิ่นธรรมชาติและบรรยากาศบ้าน";

export const metadata = {
  ...buildPageMetadata({
    title: HOME_TITLE,
    description: SITE_CONFIG.tagline,
    path: "/",
  }),
  title: { absolute: HOME_TITLE },
};
export default function HomePage() {
  const stories = getAllArticles()
    .filter((article) => !collections.some((item) => item.slug === article.slug))
    .slice(0, 3);
  return (
    <>
      <JournalHome />
      <div className="journal-home">
        <BotanicalIndex />
        <FeaturedStories />
        <section className="picks">
          <header>
            <h2>อ่านต่อ</h2>
            <Link href="/articles">
              ดูทั้งหมด <ArrowRight />
            </Link>
          </header>
          <div>
            {stories.map(({ slug, title, excerpt }) => (
              <Link className="story-preview" key={slug} href={"/articles/" + slug}>
                <div>
                  <Image
                    src={getArticleCover(slug).src}
                    alt=""
                    fill
                    sizes="(max-width:700px) 100vw,60vw"
                  />
                </div>
                <h3 className="story-title">{title}</h3>
                <p>{excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
        <section className="invitation">
          <div className="story-copy">
            <span className="story-kicker">แบบสำรวจกลิ่น</span>
            <h2>
              กลิ่นแบบไหน
              <br />
              ที่ทำให้คุณนึกถึงบ้าน
            </h2>
            <Link className="btn btn-primary" href="/quiz">
              ลองตอบ 5 คำถาม <ArrowRight />
            </Link>
          </div>
          <Image
            src="/images/editorial/workshop-table-warm.jpg"
            alt="ชามเซรามิกบนโต๊ะไม้"
            width={900}
            height={650}
          />
        </section>
        <ScentMemoryCommunitySection />
      </div>
    </>
  );
}
