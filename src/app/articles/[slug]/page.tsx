import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { ReadingProgressBar } from "@/components/motion/ReadingProgressBar";
import { mdxComponents } from "@/components/mdx/MdxComponents";
import { getArticleCover } from "@/lib/media";
import { formatThaiEditorialDate, formatThaiShortDate } from "@/lib/format-date";
import { getAllArticles, getArticleBySlug, getRelatedArticles, PILLAR_LABELS } from "@/lib/mdx";
import { BRAND_BYLINE, buildArticleJsonLd, buildBreadcrumbJsonLd, buildPageMetadata, SITE_CONFIG } from "@/lib/seo";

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

  const articleUrl = new URL(`/articles/${article.slug}`, SITE_CONFIG.url).toString();
  const articleJsonLd = buildArticleJsonLd({
    title: article.title,
    description: article.excerpt,
    url: articleUrl,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: BRAND_BYLINE,
    image: new URL(coverPhoto.src, SITE_CONFIG.url).toString(),
  });
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "หน้าแรก", path: "/" },
    { name: "คลังเรื่องเล่า", path: "/articles" },
    { name: article.title, path: `/articles/${article.slug}` },
  ]);

  return (
    <article className="bg-[#FCFBF8]">
      <ReadingProgressBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="mx-auto max-w-[1260px] px-6 pt-6 pb-20 md:px-12">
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
        <header className="mx-auto mt-10 mb-12 max-w-[40rem] space-y-4">
          <p>
            <Link
              href={`/articles?pillar=${article.pillar}`}
              className="text-[0.9375rem] text-[#5E5951] hover:text-[#191816] hover:underline"
            >
              {PILLAR_LABELS[article.pillar].series}
            </Link>
          </p>

          <h1 className="font-serif text-[1.9375rem] font-normal leading-[1.42] text-[#191816] sm:text-[2.375rem]">
            {article.title}
          </h1>

          <p className="max-w-[40rem] text-[1.0625rem] leading-[1.8] text-[#4A4640]">{article.excerpt}</p>

          <p className="text-[0.9375rem] text-[#6B655C]">
            {BRAND_BYLINE}
            <span aria-hidden="true"> · </span>
            <time dateTime={article.publishedAt}>{formatThaiEditorialDate(article.publishedAt)}</time>
            <span aria-hidden="true"> · </span>
            {article.readingTimeLabel}
          </p>
        </header>

        {/* Lead Photography Anchor (Wider than Reading Column) */}
        <div className="mx-auto mb-14 max-w-[1060px]">
          <EditorialImage
            photo={coverPhoto}
            aspect="3/2"
            priority
            sizes="(max-width: 1060px) 100vw, 1060px"
          />
        </div>

        {/* Essay Body (Wide Container for Break-out Spreads; Prose Elements Self-Center at 64ch) */}
        <div className="mx-auto max-w-[1060px]">
          <MDXRemote source={article.content} components={mdxComponents} />

          {/* Whisper-Quiet Commerce Closing Line & Editorial Credits */}
          <footer className="mx-auto mt-14 max-w-[64ch] space-y-8">
            <p className="leading-[1.85] text-[#2C2A27]">
              ถ้าอยากไล่โทนกลิ่นของตัวเอง ลอง{" "}
              <Link href="/quiz" className="underline underline-offset-[5px] hover:text-[#465645]">
                แบบสำรวจกลิ่น
              </Link>{" "}
              หรือ{" "}
              <Link href="/contact" className="underline underline-offset-[5px] hover:text-[#465645]">
                เขียนถึงทีมหอมดี
              </Link>{" "}
              เมื่อมีคำถามเกี่ยวกับบทความนี้
            </p>

            <div className="space-y-1.5 border-t border-[#E5E0D6] pt-6 text-[0.9375rem] text-[#4A4640]">
              <p>เรื่องโดย {BRAND_BYLINE}</p>
              <p>
                ภาพ: {coverPhoto.credit}{" "}
                <a
                  href={coverPhoto.sourceUrl}
                  className="underline underline-offset-4 hover:text-[#465645]"
                  rel="noopener noreferrer"
                >
                  แหล่งภาพ
                </a>
              </p>
            </div>

            {/* Quiet Compliance Note */}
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
          <div className="mx-auto max-w-[1260px] space-y-10 px-6 md:px-12">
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
