"use client";

import { SaveStory, useSaved } from "@/components/ui/SaveStory";
import { useEffect, useRef } from "react";
import Link from "@/components/ui/NavigationLink";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { getArticleCover } from "@/lib/media";
import { formatThaiShortDate } from "@/lib/format-date";
import { CALM_EASE, TAB_SPRING } from "@/lib/motion-tokens";
import { useHydratedReducedMotion } from "@/components/motion/useHydratedReducedMotion";
import {
  ARTICLE_PILLARS,
  PILLAR_LABELS,
  type ArticlePillar,
  type ArticleSummary,
} from "@/lib/article-types";

interface ArticlesBrowserProps {
  articles: ArticleSummary[];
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
    return searchable.includes(trimmed);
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
          เลือกเรื่องจากคลัง →
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-7 sm:space-y-12 library">
      {onlySaved && (
        <div className="shelf-title items-center">
          <strong>เรื่องที่บันทึก</strong>
          <Link href="/articles" className="inline-flex min-h-12 items-center">
            ดูทุกเรื่อง →
          </Link>
        </div>
      )}

      <div className="flex flex-col justify-between gap-2 border-y border-[var(--color-border-subtle)] py-1.5 lg:flex-row lg:items-center lg:gap-6">
        <div
          role="group"
          aria-label="กรองเรื่องเล่าตามหมวดหมู่"
          className="grid grid-cols-2 gap-x-3 sm:flex sm:flex-wrap sm:items-center sm:gap-x-7"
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
                className="tactile-press relative min-h-12 min-w-0 py-2 text-left text-base leading-relaxed text-balance text-[color:var(--color-text-secondary)] transition-colors hover:text-[color:var(--sea)] aria-pressed:font-medium aria-pressed:text-[color:var(--sea)]"
              >
                <span>
                  {label}&nbsp;({count})
                </span>
                {active && (
                  <motion.span
                    layoutId="archive-series-underline"
                    transition={prefersReducedMotion ? { duration: 0 } : TAB_SPRING}
                    className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-current"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72 lg:shrink-0">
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
            className="min-h-12 w-full border-b border-[var(--color-border-strong)] bg-transparent py-2 pr-2 pl-7 text-[length:var(--font-size-sm)] text-[color:var(--color-text-primary)] placeholder:text-[color:var(--color-text-muted)]"
          />
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={selectedPillar}
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -4 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: CALM_EASE }}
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
                onClick={() => updateArchive({ pillar: "all", q: "" })}
                className="editorial-link tactile-press text-[length:var(--font-size-sm)]"
              >
                ล้างตัวกรอง
              </button>
            </div>
          ) : (
            <div className="grid gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article, index) => (
                <article key={article.slug} className="group flex flex-col story-card">
                  <Link
                    href={`/articles/${article.slug}`}
                    aria-label={article.title}
                    className="block"
                  >
                    <EditorialImage
                      photo={getArticleCover(article.slug)}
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
                          href={`/articles/${article.slug}`}
                          className="text-[color:var(--color-text-primary)] transition-colors duration-200 group-hover:text-[color:var(--color-olive)]"
                        >
                          {article.title}
                        </Link>
                      </h2>

                      <p className="text-[length:var(--font-size-base)] font-normal leading-[1.82] text-[color:var(--color-text-secondary)]">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-[var(--color-border-subtle)]/70 pt-3">
                      <span className="text-[0.875rem] text-[color:var(--color-text-secondary)]">
                        {PILLAR_LABELS[article.pillar].series}
                      </span>
                      <time
                        dateTime={article.publishedAt}
                        className="shrink-0 font-serif text-[0.875rem] text-[color:var(--color-text-muted)]"
                      >
                        {formatThaiShortDate(article.publishedAt)}
                      </time>
                    </div>
                  </div>
                  <SaveStory slug={article.slug} />
                </article>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
