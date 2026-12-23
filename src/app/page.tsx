import { StoryTitle } from "@/components/ui/ThaiText";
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
                <h3 className="story-title">
                  <StoryTitle text={title} />
                </h3>
                <p>{excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
        <section className="community-gallery" aria-labelledby="community-heading">
          <h2 id="community-heading">เวิร์กช็อปของหอมดี</h2>
          <p className="mb-5 text-[color:var(--sea)]">ภาพจำลองแสดงแนวคิดกิจกรรมเรียนรู้กลิ่นจากพืช</p>
          <div className="community-mosaic">
            <div className="community-lead">
              <Image
                src="/story/community-table.webp"
                alt="ผู้เข้าร่วมกิจกรรมนั่งล้อมโต๊ะไม้ในแสงแดดอ่อน ทดลองดมกลิ่นจากเปลือกส้ม สมุนไพรสด และกระดาษทดลองกลิ่นร่วมกันอย่างเป็นกันเอง"
                fill
                unoptimized
                className="editorial-film"
              />
            </div>
            <div className="community-pair">
              <div>
                <Image
                  src="/story/community-moments.webp"
                  alt="ผู้เข้าร่วมสองคนยิ้มและพูดคุยกันขณะทดลองดมกลิ่นสมุนไพรสดและจดบันทึกลงสมุดบนโต๊ะไม้"
                  fill
                  unoptimized
                  className="editorial-film"
                />
              </div>
              <div>
                <Image
                  src="/story/community-hands.webp"
                  alt="มือของผู้เข้าร่วมกำลังปอกผิวส้มสดและจัดเตรียมวัตถุดิบพฤกษศาสตร์บนชามเซรามิกและผ้าลินินในแสงบ่าย"
                  fill
                  unoptimized
                  className="editorial-film"
                />
              </div>
            </div>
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
            <Link className="btn btn-primary btn-slot" href="/quiz">
              <span className="btn-slot-track">
                <span className="btn-slot-face">
                  ลองตอบ 5 คำถาม <ArrowRight aria-hidden="true" />
                </span>
                <span className="btn-slot-face" aria-hidden="true">
                  ลองตอบ 5 คำถาม <ArrowRight aria-hidden="true" />
                </span>
              </span>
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
