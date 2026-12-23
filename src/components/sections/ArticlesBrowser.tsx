"use client";

import { SaveStory, useSaved } from "@/components/ui/SaveStory";
import { useEffect, useRef, type ReactNode } from "react";
import { StoryTitle } from "@/components/ui/ThaiText";
import Link from "@/components/ui/NavigationLink";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";
import { motion } from "motion/react";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { getArticleCover } from "@/lib/media";
import { CALM_EASE } from "@/lib/motion-tokens";
import { useHydratedReducedMotion } from "@/components/motion/useHydratedReducedMotion";
import {
  ARTICLE_PILLARS,
  PILLAR_LABELS,
  type ArticlePillar,
  type ArticleSummary,
} from "@/lib/article-types";

interface ArticlesBrowserProps {
  articles: (ArticleSummary & { passages?: { anchor?: string; text: string }[] })[];
}

function updateArchive(filters: { pillar?: ArticlePillar | "all"; q?: string }) {
  const url = new URL(window.location.href);
  if (filters.pillar === "all") url.searchParams.delete("pillar");
  else if (filters.pillar) url.searchParams.set("pillar", filters.pillar);
  if (filters.q === "") url.searchParams.delete("q");
  else if (filters.q) url.searchParams.set("q", filters.q);
  if (url.href === window.location.href) return;
  if (filters.pillar) window.history.pushState(null, "", url);
  else window.history.replaceState(null, "", url);
}

const relatedTerms: Record<string, string[]> = {
  citrus: ["ซิตรัส"],
  ส้ม: ["ซิตรัส"],
  ซิตรัส: ["ผิวส้ม"],
  แมว: ["สัตว์เลี้ยง"],
  หมา: ["สัตว์เลี้ยง"],
  ลาเวนเดอร์: ["ดอกไม้"],
  มินต์: ["สะระแหน่"],
  กลิ่นไม้: ["เนื้อไม้"],
  jasmine: ["มะลิ"],
  mint: ["สะระแหน่"],
};

function searchExcerpt(text: string, term: string) {
  const at = text.toLowerCase().indexOf(term);
  const after = at + term.length;
  if (typeof Intl.Segmenter !== "function") return text;
  const words = new Intl.Segmenter("th", { granularity: "word" }).segment(text);
  const start = words.containing(Math.max(0, at - 38))?.index ?? 0;
  const end = words.containing(after + 84)?.index ?? text.length;
  // Keep tone marks and vowels with their base even for a partial query.
  const clusters = new Intl.Segmenter("th").segment(text);
  const first = clusters.containing(at)?.index ?? at;
  const last = clusters.containing(after - 1);
  const limit = last ? last.index + last.segment.length : after;
  return (
    <>
      {start > 0 && "…"}
      {text.slice(start, first).trimStart()}
      <mark>{text.slice(first, limit)}</mark>
      {text.slice(limit, end).trimEnd()}
      {end < text.length && "…"}
    </>
  );
}

export function ArticlesBrowser({ articles }: ArticlesBrowserProps) {
  const searchParams = useSearchParams();
  const saved = useSaved();
  const onlySaved = searchParams.get("saved") === "1";
  const selectedPillar =
    ARTICLE_PILLARS.find((pillar) => pillar === searchParams.get("pillar")) ?? "all";
  const query = searchParams.get("q") ?? "";
  const search = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (window.location.hash === "#article-search") search.current?.focus();
  }, [onlySaved]);
  useEffect(() => {
    const input = search.current;
    if (input && input.value !== query)
      input.value = new URLSearchParams(window.location.search).get("q") ?? "";
  }, [query]);
  const prefersReducedMotion = useHydratedReducedMotion();

  const savedSlugs = new Set(saved.split(","));
  const shelf = onlySaved ? articles.filter((article) => savedSlugs.has(article.slug)) : articles;
  const trimmed = query.trim().toLowerCase();
  const details = new Map<string, { href: string; excerpt: ReactNode }>();
  const terms = [
    trimmed,
    ...(Object.hasOwn(relatedTerms, trimmed) ? (relatedTerms[trimmed] ?? []) : []),
  ];
  const matches = shelf.filter((article) => {
    if (!trimmed) return true;
    const searchable = [
      article.title,
      article.excerpt,
      PILLAR_LABELS[article.pillar].th,
      PILLAR_LABELS[article.pillar].series,
      ...article.tags,
    ]
      .join(" ")
      .toLowerCase();
    for (const term of terms) {
      const passage =
        article.passages?.find((p) => p.anchor && p.text.toLowerCase().includes(term)) ??
        article.passages?.find((p) => p.text.toLowerCase().includes(term));
      if (passage) {
        details.set(article.slug, {
          href: "/articles/" + article.slug + (passage.anchor ? "#" + passage.anchor : ""),
          excerpt: searchExcerpt(passage.text, term),
        });
        return true;
      }
      if (searchable.includes(term)) return true;
    }
    return false;
  });
  const filteredArticles =
    selectedPillar === "all"
      ? matches
      : matches.filter((article) => article.pillar === selectedPillar);

  if (onlySaved && shelf.length === 0) {
    return (
      <div className="library space-y-3 border-t border-[var(--color-border-subtle)] pt-8">
        <h2 className="font-serif text-2xl">ยังไม่มีเรื่องที่บันทึก</h2>
        <p>กด “เก็บไว้อ่าน” ใต้เรื่องที่สนใจ แล้วกลับมาอ่านได้ในเบราว์เซอร์นี้</p>
        <Link className="editorial-link inline-flex min-h-12 items-center" href="/articles">
          เลือกเรื่องจากคลัง <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-7 sm:space-y-12 library">
      {onlySaved && (
        <div className="shelf-title items-center">
          <strong>เรื่องที่บันทึก</strong>
          <Link href="/articles" className="inline-flex min-h-12 items-center gap-2">
            ดูทุกเรื่อง <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      )}

      <div className="flex flex-col justify-between gap-2 border-t border-[var(--color-border-subtle)] pt-1.5 lg:flex-row lg:items-center lg:gap-6">
        <div
          role="group"
          aria-label="กรองเรื่องเล่าตามหมวดหมู่"
          className="series-menu grid grid-cols-2 gap-x-3 sm:flex sm:flex-wrap sm:items-center sm:gap-x-7"
        >
          {(["all", ...ARTICLE_PILLARS] as const).map((pillar) => {
            const count =
              pillar === "all" ? matches.length : matches.filter((a) => a.pillar === pillar).length;
            const label = pillar === "all" ? "ทั้งหมด" : PILLAR_LABELS[pillar].series;
            const active = selectedPillar === pillar;
            return (
              <button
                key={pillar}
                type="button"
                aria-pressed={active}
                onClick={() => updateArchive({ pillar })}
                className="series-tab tactile-press relative min-h-12 min-w-0 py-2 text-left text-base leading-relaxed text-balance text-[color:var(--color-text-secondary)] transition-colors aria-pressed:font-medium aria-pressed:text-[color:var(--sea)]"
              >
                <span>
                  {label} <sup>{count}</sup>
                </span>
              </button>
            );
          })}
        </div>

        <div className="archive-search relative w-full lg:w-72 lg:shrink-0">
          <label htmlFor="article-search" className="sr-only">
            ค้นหาบทความภาษาไทย
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-0 h-4 w-4 -translate-y-1/2 text-[color:var(--color-text-secondary)]"
            aria-hidden="true"
          />
          <input
            id="article-search"
            type="search"
            name="q"
            autoComplete="off"
            ref={search}
            defaultValue={query}
            onChange={(event) => updateArchive({ q: event.target.value })}
            placeholder={onlySaved ? "ค้นหาในเรื่องที่บันทึก…" : "ค้นหาเรื่องเล่า เช่น กลิ่นไม้…"}
            className="min-h-12 w-full border-b border-[var(--sand)] bg-transparent py-2 pr-2 pl-7 text-[length:var(--font-size-sm)] text-[color:var(--color-text-primary)] placeholder:text-[color:var(--color-text-muted)]"
          />
        </div>
      </div>

      <p className="sr-only" role="status" aria-atomic="true">
        พบ {filteredArticles.length} เรื่อง
      </p>
      <motion.div
        key={selectedPillar}
        className="archive-results"
        initial={prefersReducedMotion ? false : { opacity: 0.65, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.16, ease: CALM_EASE }}
      >
        {filteredArticles.length === 0 ? (
          <div className="border-y border-[var(--color-border-subtle)] py-16 text-center space-y-4">
            <p className="font-serif text-2xl text-[color:var(--color-text-primary)]">
              {query.trim() ? "ไม่พบเรื่องที่ตรงกับคำค้น" : "ยังไม่มีเรื่องในหมวดนี้"}
            </p>
            <p className="text-[length:var(--font-size-sm)] text-[color:var(--color-text-secondary)]">
              ลองเลือกหมวดอื่น หรือล้างตัวกรองเพื่อดู{onlySaved ? "เรื่องที่บันทึกไว้" : "ทุกเรื่องในคลัง"}
            </p>
            <button
              type="button"
              onClick={() => {
                updateArchive({ pillar: "all", q: "" });
                search.current?.focus();
              }}
              className="editorial-link tactile-press text-[length:var(--font-size-sm)]"
            >
              ล้างตัวกรอง
            </button>
            {trimmed && !onlySaved && (
              <p>
                <Link className="editorial-link" href="/articles/understanding-natural-scent-notes">
                  เริ่มจาก 4 โทนกลิ่นธรรมชาติ →
                </Link>
              </p>
            )}
          </div>
        ) : (
          <div className="grid gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article, index) => (
              <motion.article
                key={article.slug}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.52,
                  delay: prefersReducedMotion ? 0 : Math.min(index * 0.065, 0.32),
                  ease: CALM_EASE,
                }}
                className="group flex flex-col story-card story-preview"
              >
                <Link
                  href={details.get(article.slug)?.href ?? `/articles/${article.slug}`}
                  aria-hidden="true"
                  tabIndex={-1}
                  className="block"
                >
                  <EditorialImage
                    photo={getArticleCover(article.slug)}
                    priority={index === 0}
                    aspect="3/2"
                    sizes={
                      index === 0
                        ? "(max-width:768px) 100vw,55vw"
                        : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    }
                  />
                </Link>

                <div className="mt-5 flex flex-1 flex-col justify-between space-y-5">
                  <div className="space-y-2.5">
                    <h2 className="font-serif text-[1.3125rem] font-normal leading-[1.42]">
                      <Link
                        href={details.get(article.slug)?.href ?? `/articles/${article.slug}`}
                        className="story-title"
                      >
                        <StoryTitle text={article.title} />
                      </Link>
                    </h2>

                    <p className="text-[length:var(--font-size-base)] font-normal leading-[1.82] text-[color:var(--color-text-secondary)]">
                      {details.get(article.slug)?.excerpt ?? article.excerpt}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-[var(--color-border-subtle)]/70 pt-3">
                    <span className="text-[0.875rem] text-[color:var(--color-text-secondary)]">
                      {PILLAR_LABELS[article.pillar].series}
                    </span>
                  </div>
                </div>
                <SaveStory slug={article.slug} title={article.title} />
              </motion.article>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
