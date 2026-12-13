import { SaveStory } from "@/components/ui/SaveStory";
import Link from "@/components/ui/NavigationLink";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { LineOaLink } from "@/components/ui/LineOaLink";
import { ReadingProgressBar } from "@/components/motion/ReadingProgressBar";
import { mdxComponents } from "@/components/mdx/MdxComponents";
import { getArticleCover } from "@/lib/media";
import { formatThaiEditorialDate, formatThaiShortDate } from "@/lib/format-date";
import { getAllArticles, getArticleBySlug, getRelatedArticles, PILLAR_LABELS } from "@/lib/mdx";
import { buildArticleJsonLd, buildPageMetadata, SITE_CONFIG } from "@/lib/seo";
import { WORKSHOP_ENABLED } from "@/lib/features";
import { ThaiPhrases } from "@/components/ui/ThaiText";

interface ArticleDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticleDetailPageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return buildPageMetadata({
      title: "ไม่พบบทความ",
      description: SITE_CONFIG.tagline,
      path: `/articles/${slug}`,
    });
  }

  return buildPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/articles/${article.slug}`,
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
  });
}

export default async function ArticleDetailPage({ params }: ArticleDetailPageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const coverPhoto = getArticleCover(article.slug);
  const relatedArticles = getRelatedArticles(article.slug, article.pillar, 3);

  const articleJsonLd = buildArticleJsonLd({
    title: article.title,
    description: article.excerpt,
    url: new URL(`/articles/${article.slug}`, SITE_CONFIG.url).toString(),
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: article.author,
    image: new URL(coverPhoto.src, SITE_CONFIG.url).toString(),
  });

  return (
    <article className="bg-[#FCFBF8]">
      <ReadingProgressBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <div className="mx-auto px-[var(--gutter)] pt-6 pb-20">
        {/* Full Editorial Breadcrumb */}
        <nav aria-label="เส้นทางหน้า" className="text-[0.875rem] text-[#5E5951]">
          <Link href="/" className="transition-colors hover:text-[#191816]">
            หน้าแรก
          </Link>
          <span aria-hidden="true" className="mx-2 text-[#D6D0C4]">
            /
          </span>
          <Link href="/articles" className="transition-colors hover:text-[#191816]">
            คลังเรื่องเล่า
          </Link>
          <span aria-hidden="true" className="mx-2 text-[#D6D0C4]">
            /
          </span>
          <span className="text-[#191816]">{article.title}</span>
        </nav>

        {/* TOAST-Inspired Centered Editorial Header */}
        <header className="mx-auto mt-10 mb-12 max-w-[780px] space-y-4 text-center">
          <p className="font-serif text-[0.9375rem] font-medium text-[#191816]">หอมดี มีเรื่องเล่า</p>

          <time
            dateTime={article.publishedAt}
            className="block font-serif text-[0.9375rem] text-[#6B655C]"
          >
            {formatThaiEditorialDate(article.publishedAt)}
          </time>

          <h1 className="pt-1 font-serif text-[1.9375rem] font-normal leading-[1.36] text-[#191816] sm:text-[2.375rem]">
            <ThaiPhrases text={article.title} />
          </h1>

          <p className="pt-1">
            <Link
              href={`/articles?pillar=${article.pillar}`}
              className="inline-flex min-h-12 items-center text-[0.875rem] text-[#5E5951] transition-colors hover:text-[#191816]"
            >
              {PILLAR_LABELS[article.pillar].series}
            </Link>
          </p>
          <SaveStory slug={article.slug} />
        </header>

        {/* Lead Photography Anchor (Wider than Reading Column) */}
        <div className="mx-auto mb-14 max-w-[1440px]">
          <EditorialImage
            photo={coverPhoto}
            aspect="3/2"
            priority
            sizes="(max-width: 1440px) 100vw, 1440px"
          />
        </div>

        {/* Essay Body (Wide Container for Break-out Spreads; Prose Elements Self-Center at 64ch) */}
        <div className="mx-auto max-w-[1060px]">
          <MDXRemote source={article.content} components={mdxComponents} />

          {/* Whisper-Quiet Commerce Closing Line & Editorial Credits */}
          <footer className="mx-auto mt-14 max-w-[64ch] space-y-8">
            <p className="leading-[1.85] text-[#2C2A27]">
              หากอยากทดลองสัมผัสโทนกลิ่นธรรมชาติด้วยตัวเอง{" "}
              {WORKSHOP_ENABLED && (
                <>
                  สามารถดูตารางกิจกรรม{" "}
                  <Link
                    href="/workshop"
                    className="underline decoration-[#191816]/60 decoration-1 underline-offset-[5px] transition-colors hover:text-[#465645] hover:decoration-[#465645]"
                  >
                    Discover Your Scent
                  </Link>{" "}
                </>
              )}
              สำรวจโทนกลิ่นประจำตัวผ่าน{" "}
              <Link
                href="/quiz"
                className="underline decoration-[#191816]/60 decoration-1 underline-offset-[5px] transition-colors hover:text-[#465645] hover:decoration-[#465645]"
              >
                Scent Passport
              </Link>{" "}
              หรือสอบถามทีมบรรณาธิการเพิ่มเติมได้ทาง{" "}
              <LineOaLink
                fallbackContentId={article.contentId}
                prefillMessage={`สวัสดีครับ/ค่ะ อ่านบทความ “${article.title}” แล้วมีคำถามอยากสอบถามเพิ่มเติม`}
                className="underline decoration-[#191816]/60 decoration-1 underline-offset-[5px] transition-colors hover:text-[#465645] hover:decoration-[#465645]"
              >
                LINE
              </LineOaLink>
            </p>

            {/* Magazine Credits */}
            <div className="space-y-1.5 border-t border-[#E5E0D6] pt-6 font-serif text-[0.9375rem] text-[#4A4640]">
              <p>เรื่องโดย {article.author}</p>
              <p>ภาพ: {coverPhoto.credit}</p>
            </div>

            <aside className="border-t border-[#E5E0D6] pt-5 text-[0.875rem] leading-[1.8] text-[#6B655C]">
              <span className="font-medium text-[#4A4640]">หมายเหตุด้านข้อมูล:</span>{" "}
              {article.safetyNote}
            </aside>
          </footer>
        </div>
      </div>

      {/* Full-Width Warm Linen Band — Related Stories (3-Column TOAST Split-Footer) */}
      {relatedArticles.length > 0 && (
        <section
          aria-label="เรื่องเล่าที่เกี่ยวข้อง"
          className="border-t border-[#E5E0D6] bg-[#F2EFE9] py-18 sm:py-22"
        >
          <div className="mx-auto space-y-10 px-[var(--gutter)]">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-serif text-[1.5rem] font-normal text-[#191816] sm:text-[1.75rem]">
                {PILLAR_LABELS[article.pillar].series}
              </h2>
              <Link
                href={`/articles?pillar=${article.pillar}`}
                className="editorial-link text-[0.9375rem]"
              >
                ดูทั้งหมด
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-3">
              {relatedArticles.map((related) => (
                <article key={related.slug} className="group flex flex-col">
                  <Link href={`/articles/${related.slug}`} className="block overflow-hidden">
                    <EditorialImage
                      photo={getArticleCover(related.slug)}
                      aspect="3/2"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </Link>

                  <div className="mt-5 flex flex-1 flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-serif text-[1.25rem] font-normal leading-[1.42]">
                        <Link
                          href={`/articles/${related.slug}`}
                          className="text-[#191816] transition-colors duration-200 group-hover:text-[#465645]"
                        >
                          {related.title}
                        </Link>
                      </h3>
                      <p className="text-[1.0625rem] font-normal leading-[1.8] text-[#4A4640]">
                        {related.excerpt}
                      </p>
                    </div>

                    <div className="flex items-baseline justify-between gap-3 border-t border-[#DED8CC] pt-3">
                      <span className="text-[0.875rem] text-[#5E5951]">
                        {PILLAR_LABELS[related.pillar].series}
                      </span>
                      <time
                        dateTime={related.publishedAt}
                        className="shrink-0 font-serif text-[0.875rem] text-[#6B655C]"
                      >
                        {formatThaiShortDate(related.publishedAt)}
                      </time>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
