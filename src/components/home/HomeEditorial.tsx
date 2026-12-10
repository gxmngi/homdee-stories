import Link from "next/link";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { HeroFilm } from "@/components/home/HeroFilm";
import { BRAND_BYLINE } from "@/lib/seo";
import { EDITORIAL_PHOTOS } from "@/lib/media";
import { PILLAR_LABELS, type ArticleSummary } from "@/lib/article-types";
import { formatThaiShortDate } from "@/lib/format-date";
import { getArticleCover } from "@/lib/media";

const FAMILIES = [
  {
    title: "ใบมะกรูด",
    detail: "กลิ่นอยู่ที่ใบและเปลือก พออากาศถูกมันก็จาง",
    photo: EDITORIAL_PHOTOS.scentCitrus,
  },
  {
    title: "ดอกมะลิ",
    detail: "ดอกเล็ก สีขาว กลิ่นอยู่ใกล้กว่าที่ภาพบอก",
    photo: EDITORIAL_PHOTOS.scentFloral,
  },
  {
    title: "เนื้อไม้",
    detail: "เสี้ยนโทนอำพัน กลิ่นกลุ่มนี้มักอยู่หลังกลิ่นอื่นจาง",
    photo: EDITORIAL_PHOTOS.scentWoody,
  },
  {
    title: "ตะไคร้",
    detail: "มัดจากตลาด ใบยาว โคนอวบ",
    photo: EDITORIAL_PHOTOS.scentHerbal,
  },
] as const;

const BEATS = [
  { when: "นาทีแรก", what: "เปลือกและใบที่ระเหยเร็วทักก่อน" },
  { when: "หลังนั้น", what: "ดอกและใบที่อยู่ต่อค่อยชัด" },
  { when: "นานสุด", what: "เนื้อไม้ยังอยู่ในห้องที่เงียบแล้ว" },
] as const;

export function HomeEditorial({ articles }: { articles: ArticleSummary[] }) {
  const lead =
    articles.find((article) => article.slug === "understanding-natural-scent-notes") ??
    articles[0];
  const rest = lead ? articles.filter((article) => article.slug !== lead.slug) : [];

  return (
    <div className="bg-[var(--color-bg-canvas)]">
      <section className="mx-auto grid max-w-[1260px] items-end gap-10 px-6 py-10 md:px-12 lg:grid-cols-12 lg:py-16">
        <div className="lg:col-span-7">
          <HeroFilm />
        </div>
        <div className="space-y-6 lg:col-span-5 lg:pb-8">
          <h1 className="font-serif text-[2rem] leading-[1.42] text-[var(--color-text-primary)] sm:text-[2.75rem]">
            <span className="block">เปลือกส้มในมือ</span>
            <span className="block">ก่อนจะเรียกมันว่ากลิ่น</span>
          </h1>
          <p className="max-w-[36rem] text-[1.125rem] leading-[1.85] text-[var(--color-text-secondary)]">
            ที่นี่อ่านเรื่องกลิ่นจากพืช วิธีอยู่กับกลิ่นในบ้าน และข้อควรระวังเมื่อบ้านมีหลายวัย
          </p>
          {lead ? (
            <Link href={`/articles/${lead.slug}`} className="editorial-button">
              อ่านเรื่องโน้ตกลิ่น
            </Link>
          ) : null}
        </div>
      </section>

      {lead ? (
        <section
          aria-labelledby="lead-story-heading"
          className="border-t border-[var(--color-border-subtle)]"
        >
          <div className="mx-auto grid max-w-[1260px] gap-10 px-6 py-14 md:px-12 lg:grid-cols-12 lg:py-20">
            <div className="lg:col-span-6">
              <Link href={`/articles/${lead.slug}`} className="group block">
                <EditorialImage
                  photo={getArticleCover(lead.slug)}
                  aspect="3/2"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </Link>
            </div>
            <div className="flex flex-col justify-center space-y-4 lg:col-span-6">
              <p className="text-[0.9375rem] text-[var(--color-text-secondary)]">
                {PILLAR_LABELS[lead.pillar].series}
              </p>
              <h2 id="lead-story-heading" className="font-serif leading-[1.42]">
                <Link
                  href={`/articles/${lead.slug}`}
                  className="text-[var(--color-text-primary)] hover:text-[var(--color-olive)]"
                >
                  {lead.title}
                </Link>
              </h2>
              <p className="max-w-[40rem] text-[1.0625rem] leading-[1.85] text-[var(--color-text-secondary)]">
                {lead.excerpt}
              </p>
              <p className="text-[0.9375rem] text-[var(--color-text-muted)]">
                {BRAND_BYLINE} · {formatThaiShortDate(lead.publishedAt)} · {lead.readingTimeLabel}
              </p>
            </div>
          </div>
          {rest.length > 0 ? (
            <div className="mx-auto max-w-[1260px] px-6 pb-16 md:px-12">
              <ul className="divide-y divide-[var(--color-border-subtle)] border-y border-[var(--color-border-subtle)]">
                {rest.map((article) => (
                  <li key={article.slug}>
                    <Link
                      href={`/articles/${article.slug}`}
                      className="group grid gap-2 py-5 hover:text-[var(--color-olive)] sm:grid-cols-12 sm:items-baseline sm:gap-6"
                    >
                      <span className="text-[0.9375rem] text-[var(--color-text-secondary)] sm:col-span-3">
                        {PILLAR_LABELS[article.pillar].series}
                      </span>
                      <span className="font-serif text-[1.25rem] leading-[1.45] text-[var(--color-text-primary)] group-hover:text-[var(--color-olive)] sm:col-span-7">
                        {article.title}
                      </span>
                      <span className="text-[0.9375rem] text-[var(--color-text-muted)] sm:col-span-2 sm:text-right">
                        {formatThaiShortDate(article.publishedAt)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="pt-6">
                <Link href="/articles" className="editorial-link">
                  คลังเรื่องเล่าทั้งหมด
                </Link>
              </p>
            </div>
          ) : null}
        </section>
      ) : null}

      <section
        id="scent-index"
        aria-labelledby="scent-index-heading"
        className="border-t border-[var(--color-border-subtle)] bg-[var(--color-surface-warm)]"
      >
        <div className="mx-auto max-w-[1260px] space-y-10 px-6 py-16 md:px-12 lg:py-20">
          <div className="max-w-[40rem] space-y-3">
            <h2 id="scent-index-heading">สี่วัตถุดิบ ที่บทความพูดถึง</h2>
            <p className="text-[1.0625rem] leading-[1.85] text-[var(--color-text-secondary)]">
              ใบมะกรูด ดอกมะลิ เนื้อไม้ และตะไคร้ คนละภาพ คนละที่มา เครดิตอยู่ใต้ภาพ
            </p>
          </div>
          <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {FAMILIES.map((family) => (
              <li key={family.title} className="space-y-3">
                <EditorialImage
                  photo={family.photo}
                  aspect="4/5"
                  sizes="(max-width: 640px) 100vw, 25vw"
                />
                <h3 className="font-serif text-[1.35rem]">{family.title}</h3>
                <p className="text-[1rem] leading-[1.75] text-[var(--color-text-secondary)]">
                  {family.detail}
                </p>
                <p className="text-[0.875rem] text-[var(--color-text-muted)]">
                  ภาพ: {family.photo.credit}
                </p>
              </li>
            ))}
          </ul>
          <Link href="/articles/understanding-natural-scent-notes" className="editorial-link">
            อ่านว่ากลิ่นต้น กลาง และฐานต่างกันอย่างไร
          </Link>
        </div>
      </section>

      <section aria-labelledby="scent-time-heading" className="border-t border-[var(--color-border-subtle)]">
        <div className="mx-auto max-w-[1260px] space-y-8 px-6 py-16 md:px-12">
          <h2 id="scent-time-heading">กลิ่นเปลี่ยนตามเวลา</h2>
          <ol className="grid gap-8 md:grid-cols-3">
            {BEATS.map((beat) => (
              <li key={beat.when} className="space-y-2 border-t border-[var(--color-border-strong)] pt-4">
                <p className="text-[0.9375rem] text-[var(--color-clay-text)]">{beat.when}</p>
                <p className="font-serif text-[1.35rem] leading-[1.45]">{beat.what}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-[var(--color-border-subtle)]">
        <div className="mx-auto flex max-w-[1260px] flex-col gap-6 px-6 py-16 md:px-12 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[36rem] space-y-3">
            <h2>สองนาที ดูว่าบรรยากาศแบบไหนเข้ากับบ้านคุณ</h2>
            <p className="text-[1.0625rem] leading-[1.85] text-[var(--color-text-secondary)]">
              ตอบห้าข้อบนเครื่องคุณ ผลไม่ถูกส่งออกไปไหน
            </p>
          </div>
          <Link href="/quiz" className="editorial-button">
            เริ่มแบบสำรวจ
          </Link>
        </div>
      </section>
    </div>
  );
}
