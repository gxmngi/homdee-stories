"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "@/components/ui/NavigationLink";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useIsPresent, useScroll, useTransform } from "motion/react";
import { getArticleCover } from "@/lib/media";
import { WORKSHOP_ENABLED } from "@/lib/features";
import { ThaiPhrases } from "@/components/ui/ThaiText";
import { PILLAR_LABELS, type ArticlePillar, type ArticleSummary } from "@/lib/article-types";
import { formatThaiShortDate } from "@/lib/format-date";
import { CALM_EASE, DURATION, HERO_EASE, TAB_SPRING } from "@/lib/motion-tokens";
import { useHydratedReducedMotion } from "@/components/motion/useHydratedReducedMotion";
import {
  CurtainReveal,
  HairlineRuleDraw,
  MaskedTextReveal,
  ParallaxFrame,
} from "@/components/motion/EditorialMotionPrimitives";

interface ToastMagazineHomeProps {
  articles: ArticleSummary[];
}

const HERO_AUTO_ADVANCE_MS = 8500;

const HERO_SLIDES = [
  {
    id: "slide-1",
    indexLabel: "01",
    video: {
      mp4: "/videos/hero-ritual-tea.mp4",
      webm: "/videos/hero-ritual-tea.webm",
      mobile: "/videos/hero-ritual-tea-sm.mp4",
    },
    poster: "/videos/posters/hero-ritual-tea.jpg",
    sensoryCue: "พิธีกรรมแสงเช้า · ชาร้อนสีอำพัน เปลือกส้ม และผ้าลินินทอมือ",
    title: "เพราะทุกกลิ่น มีเรื่องเล่าและเหตุผลในตัวเอง",
    ctaLabel: "อ่านเรื่องนี้",
    href: "/articles/understanding-natural-scent-notes",
  },
  {
    id: "slide-2",
    indexLabel: "02",
    video: {
      mp4: "/videos/hero-crystal-bloom.mp4",
      webm: "/videos/hero-crystal-bloom.webm",
      mobile: "/videos/hero-crystal-bloom-sm.mp4",
    },
    poster: "/videos/posters/hero-crystal-bloom.jpg",
    sensoryCue: "แสงหักเหและละอองกลิ่น · 4 ตระกูลกลิ่นจากพืชธรรมชาติ",
    title: "รู้จัก 4 ตระกูลกลิ่นจากพืชธรรมชาติ และจังหวะของบ้าน",
    ctaLabel: "อ่านเรื่องนี้",
    href: "/articles/essential-oil-vs-fragrance-oil",
  },
  {
    id: "slide-3",
    indexLabel: "03",
    video: {
      mp4: "/videos/hero-morning-leaves.mp4",
      webm: "/videos/hero-morning-leaves.webm",
      mobile: "/videos/hero-morning-leaves-sm.mp4",
    },
    poster: "/videos/posters/hero-morning-leaves.jpg",
    sensoryCue: "แสงแดดผ่านใบไม้ · เวิร์กช็อปกลุ่มเล็กจำกัด 20 ที่นั่ง",
    title: "Discover Your Scent — ค้นหาโทนกลิ่นที่ใช่สำหรับคุณ",
    ctaLabel: WORKSHOP_ENABLED ? "ดูรายละเอียดกิจกรรม" : "สำรวจโทนกลิ่น",
    href: WORKSHOP_ENABLED ? "/workshop" : "/quiz",
  },
] as const;

type HeroSlide = (typeof HERO_SLIDES)[number];
type SlideDirection = -1 | 1;

interface HeroTransition {
  direction: SlideDirection;
  reducedMotion: boolean;
}

const heroShotVariants = {
  enter: ({ direction, reducedMotion }: HeroTransition) => ({
    x: reducedMotion ? "0%" : `${direction * 6}%`,
    scale: reducedMotion ? 1 : 1.13,
    opacity: reducedMotion ? 1 : 0,
  }),
  center: { x: "0%", scale: 1, opacity: 1 },
  exit: ({ direction, reducedMotion }: HeroTransition) => ({
    x: reducedMotion ? "0%" : `${direction * -3}%`,
    scale: reducedMotion ? 1 : 1.07,
    opacity: reducedMotion ? 0 : 1,
  }),
};

function HeroShot({ slide, transition }: { slide: HeroSlide; transition: HeroTransition }) {
  const isPresent = useIsPresent();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isPresent && !transition.reducedMotion) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isPresent, transition.reducedMotion]);

  return (
    <motion.div
      custom={transition}
      variants={heroShotVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{
        duration: transition.reducedMotion ? 0 : DURATION.slow,
        ease: HERO_EASE,
        opacity: {
          duration: transition.reducedMotion ? 0 : DURATION.gentle,
          ease: CALM_EASE,
        },
      }}
      style={{ zIndex: isPresent ? 1 : 0 }}
      aria-hidden={!isPresent}
      className="absolute inset-0"
    >
      <video
        ref={videoRef}
        autoPlay={!transition.reducedMotion}
        muted
        loop
        playsInline
        preload="auto"
        poster={slide.poster}
        aria-label={slide.sensoryCue}
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src={slide.video.mobile} type="video/mp4" media="(max-width: 767px)" />
        <source src={slide.video.mp4} type="video/mp4" media="(min-width: 768px)" />
        <source src={slide.video.webm} type="video/webm" media="(min-width: 768px)" />
      </video>
    </motion.div>
  );
}

type FilterKey = "all" | ArticlePillar;

const CATEGORY_TABS: ReadonlyArray<{
  key: FilterKey;
  label: string;
}> = [
  { key: "all", label: "ทั้งหมด" },
  { key: "scent-knowledge", label: PILLAR_LABELS["scent-knowledge"].series },
  { key: "everyday-lifestyle", label: PILLAR_LABELS["everyday-lifestyle"].series },
  { key: "myth-safety", label: PILLAR_LABELS["myth-safety"].series },
];

export function ToastMagazineHome({ articles }: ToastMagazineHomeProps) {
  const [mounted, setMounted] = useState(false);
  const [{ index: activeSlide, direction }, setHeroSlide] = useState<{
    index: number;
    direction: SlideDirection;
  }>({ index: 0, direction: 1 });
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [heroPaused, setHeroPaused] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const heroContainerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useHydratedReducedMotion();

  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroContainerRef,
    offset: ["start start", "end start"],
  });
  const heroParallaxY = useTransform(heroScrollProgress, [0, 1], [0, 10]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only hero progress mount gate
    setMounted(true);

    for (const { poster } of HERO_SLIDES.slice(1)) {
      const image = new window.Image();
      image.fetchPriority = "low";
      image.src = poster;
    }
  }, []);

  const slide = HERO_SLIDES[activeSlide] ?? HERO_SLIDES[0];
  const heroTransition = { direction, reducedMotion: prefersReducedMotion };

  const stepSlide = useCallback((direction: SlideDirection) => {
    setHeroSlide(({ index }) => ({
      index: (index + direction + HERO_SLIDES.length) % HERO_SLIDES.length,
      direction,
    }));
  }, []);

  const selectSlide = (index: number) => {
    setHeroSlide((current) => {
      if (current.index === index) return current;
      return { index, direction: index > current.index ? 1 : -1 };
    });
  };

  useEffect(() => {
    if (!mounted || heroPaused || prefersReducedMotion) return;
    const timer = window.setTimeout(() => stepSlide(1), HERO_AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [activeSlide, mounted, heroPaused, prefersReducedMotion, stepSlide]);

  const handleHeroKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepSlide(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      stepSlide(1);
    }
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
    setHeroPaused(true);
  };

  const resetTouch = () => {
    touchStart.current = null;
    setHeroPaused(false);
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    const end = event.changedTouches[0];
    resetTouch();
    if (!start || !end) return;

    const dx = end.clientX - start.x;
    const dy = end.clientY - start.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      event.preventDefault();
      stepSlide(dx > 0 ? -1 : 1);
    }
  };

  const filteredArticles = useMemo(() => {
    if (activeFilter === "all") return articles;
    return articles.filter((article) => article.pillar === activeFilter);
  }, [articles, activeFilter]);

  const showLeadStory = activeFilter === "all" && filteredArticles.length > 0;
  const leadArticle = showLeadStory ? filteredArticles[0] : null;
  const gridArticles = showLeadStory ? filteredArticles.slice(1, 4) : filteredArticles;

  return (
    <div className="bg-[#FCFBF8]">
      <div className="mx-auto max-w-[1260px] px-6 md:px-12">
        {/* Clean Magazine Masthead (Enhanced 4-Framework Scale Contrast + Terracotta Accent) */}
        <header className="pt-5 pb-4 text-center sm:pt-6 sm:pb-5 lg:pt-6 lg:pb-5">
          <h1 className="mt-1 font-serif text-[2.35rem] font-normal leading-[1.3] text-[#191816] sm:text-[2.95rem] lg:text-[3.5rem]">
            <MaskedTextReveal immediate>
              <ThaiPhrases text="หอมดี มีเรื่องเล่า" />
            </MaskedTextReveal>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.68, delay: 0.08, ease: CALM_EASE }
            }
            className="mx-auto mt-1.5 max-w-[540px] text-[1.125rem] font-normal leading-[1.82] text-[#4A4640]"
          >
            บันทึกเรื่องกลิ่นจากพืชธรรมชาติ และจังหวะอันเงียบสงบของบ้าน
          </motion.p>
        </header>
      </div>

      {/* Wide TOAST Magazine Cinema Hero Stage (Commanding Widescreen Video Showcase) */}
      <div className="mx-auto w-full max-w-[1760px] px-0 sm:px-5 lg:px-8">
        <section
          aria-label="วิดีโอเรื่องเด่นประจำฉบับ"
          tabIndex={0}
          onKeyDown={handleHeroKeyDown}
          onMouseEnter={() => setHeroPaused(true)}
          onMouseLeave={() => setHeroPaused(false)}
          onFocus={() => setHeroPaused(true)}
          onBlur={() => setHeroPaused(false)}
          className="relative focus:outline-none"
        >
          <div
            ref={heroContainerRef}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={resetTouch}
            className="relative h-[460px] w-full touch-pan-y touch-pinch-zoom overflow-hidden rounded-none bg-[#1C241E] sm:h-[520px] md:h-[clamp(500px,64svh,720px)]"
          >
            <motion.div
              style={prefersReducedMotion ? { y: 0 } : { y: heroParallaxY }}
              className={`absolute inset-0 isolate ${prefersReducedMotion ? "" : "scale-[1.02]"}`}
            >
              <AnimatePresence custom={heroTransition} initial={false}>
                <HeroShot key={slide.id} slide={slide} transition={heroTransition} />
              </AnimatePresence>
            </motion.div>

            {/* WCAG-Compliant Dual Gradient Scrim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black/82 via-black/32 to-black/15"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_bottom_left,rgba(0,0,0,0.52),transparent_68%)]"
            />

            {/* Bottom-Left Crisp White Editorial Overlay + Single Dominant CTA */}
            <div className="absolute right-6 bottom-16 left-6 z-[2] max-w-[700px] sm:right-36 sm:bottom-12 md:bottom-12 md:left-12">
              <motion.div
                key={slide.id}
                initial={prefersReducedMotion ? false : { opacity: 0.7, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : DURATION.gentle,
                  ease: CALM_EASE,
                }}
              >
                <p className="mb-2.5 text-[0.875rem] font-normal !text-[#F2DEC8]">
                  <span className="font-serif">{slide.indexLabel}</span> · {slide.sensoryCue}
                </p>
                <h2 className="font-serif text-[1.55rem] font-normal leading-[1.34] !text-white md:text-[2.25rem]">
                  <ThaiPhrases text={slide.title} />
                </h2>
                <Link
                  href={slide.href}
                  className="tactile-press mt-4 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#FCFBF8] px-6 py-2.5 text-[0.9375rem] font-medium !text-[#191816] shadow-[0_8px_24px_rgba(0,0,0,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
                >
                  <span>{slide.ctaLabel}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </motion.div>
            </div>

            {/* Clean In-Frame Navigation Arrows (Zero Overflow + Strict 48x48px Touch Targets) */}
            <div className="absolute right-4 bottom-3 z-[2] flex items-center gap-2 md:right-8 md:bottom-8">
              <div
                aria-hidden="true"
                className="pointer-events-none mr-2 hidden items-baseline gap-1 font-serif text-[0.9375rem] tracking-[0.08em] text-white/90 lg:flex"
              >
                <span className="inline-block h-[22px] w-[22px] overflow-hidden text-right">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={slide.indexLabel}
                      initial={prefersReducedMotion ? false : { y: "100%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { y: "-100%", opacity: 0 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : DURATION.gentle,
                        ease: CALM_EASE,
                      }}
                      className="block leading-[22px]"
                    >
                      {slide.indexLabel}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span className="text-white/50">/</span>
                <span className="text-white/70">0{HERO_SLIDES.length}</span>
              </div>

              <button
                type="button"
                onClick={() => stepSlide(-1)}
                aria-label="เรื่องเด่นก่อนหน้า"
                className="tactile-press inline-flex min-h-12 min-w-12 items-center justify-center border border-white/35 bg-black/45 !text-white transition-colors hover:border-white/70 hover:bg-black/70"
              >
                <ArrowLeft className="h-[16px] w-[16px] stroke-[1.4]" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => stepSlide(1)}
                aria-label="เรื่องเด่นถัดไป"
                className="tactile-press inline-flex min-h-12 min-w-12 items-center justify-center border border-white/35 bg-black/45 !text-white transition-colors hover:border-white/70 hover:bg-black/70"
              >
                <ArrowRight className="h-[16px] w-[16px] stroke-[1.4]" aria-hidden="true" />
              </button>
            </div>

            {/* Circular Pagination Dots with Full 48px Accessible Tap Area */}
            <div
              role="tablist"
              aria-label="เลือกเรื่องเด่น"
              className="absolute bottom-2 left-4 z-[2] flex items-center sm:bottom-3 sm:left-1/2 sm:-translate-x-1/2"
            >
              {HERO_SLIDES.map((item, idx) => {
                const isCurrent = idx === activeSlide;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`เรื่องเด่นที่ ${idx + 1}`}
                    onClick={() => selectSlide(idx)}
                    className="tactile-press inline-flex min-h-12 min-w-12 items-center justify-center"
                  >
                    <span
                      aria-hidden="true"
                      className={`block h-[7px] rounded-full border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                        isCurrent
                          ? "w-5 border-white bg-white"
                          : "w-[7px] border-white/80 bg-transparent hover:border-white"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* SSR-Safe Terracotta Gold Auto-Advance Progress Hairline */}
            {mounted && !heroPaused && !prefersReducedMotion && (
              <motion.div
                key={`progress-${slide.id}`}
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: HERO_AUTO_ADVANCE_MS / 1000, ease: "linear" }}
                style={{ transformOrigin: "left center" }}
                className="pointer-events-none absolute right-0 bottom-0 left-0 z-[3] h-[2px] bg-[#D6A77A]"
              />
            )}
          </div>
        </section>
      </div>

      <div className="mx-auto max-w-[1260px] px-6 md:px-12">
        {/* Pure Editorial Series Filter Bar (Cleanly Directly Beneath Hero — Zero Clutter) */}
        <div className="mt-5 mb-12">
          <HairlineRuleDraw />
          <div
            role="tablist"
            aria-label="หมวดหมู่เรื่องเล่า"
            className="no-scrollbar flex flex-nowrap items-center justify-start gap-x-8 overflow-x-auto py-1 text-[0.9375rem] md:justify-center md:gap-x-10"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`tactile-press relative inline-flex min-h-12 shrink-0 whitespace-nowrap items-center transition-colors ${
                    isActive ? "font-medium text-[#191816]" : "text-[#5E5951] hover:text-[#191816]"
                  }`}
                >
                  <span>{tab.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="home-series-underline"
                      transition={TAB_SPRING}
                      className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#9A633C]"
                    />
                  )}
                </button>
              );
            })}
          </div>
          <HairlineRuleDraw delay={0.08} />
        </div>

        {/* Curated Magazine Grid (1 Lead + 3 Symmetrical Cards) */}
        <section aria-label="บทความในนิตยสารหอมดี" className="pb-20">
          <motion.div
            key={activeFilter}
            initial={prefersReducedMotion ? false : { opacity: 0.35, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: CALM_EASE }}
          >
            {leadArticle && (
              <article className="group grid grid-cols-1 items-center gap-10 border-b border-[#E5E0D6] pb-14 lg:grid-cols-12">
                <Link href={`/articles/${leadArticle.slug}`} className="block lg:col-span-7">
                  <CurtainReveal>
                    <ParallaxFrame intensity={6} className="aspect-[3/2] w-full bg-[#F2EFE9]">
                      <Image
                        src={getArticleCover(leadArticle.slug).src}
                        alt={getArticleCover(leadArticle.slug).alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="editorial-film object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    </ParallaxFrame>
                  </CurtainReveal>
                </Link>

                <div className="space-y-4 lg:col-span-5">
                  <div className="flex items-baseline justify-between text-[0.875rem] text-[#5E5951]">
                    <span>{PILLAR_LABELS[leadArticle.pillar].series}</span>
                    <time
                      dateTime={leadArticle.publishedAt}
                      className="font-serif text-[0.875rem] tracking-normal text-[#6B655C]"
                    >
                      {formatThaiShortDate(leadArticle.publishedAt)}
                    </time>
                  </div>

                  <h2 className="font-serif text-[1.6875rem] font-normal leading-[1.38] text-[#191816] md:text-[1.9375rem]">
                    <MaskedTextReveal delay={0.06}>
                      <Link
                        href={`/articles/${leadArticle.slug}`}
                        className="transition-colors duration-200 group-hover:text-[#465645]"
                      >
                        <ThaiPhrases text={leadArticle.title} />
                      </Link>
                    </MaskedTextReveal>
                  </h2>

                  <p className="text-[1.125rem] font-normal leading-[1.85] text-[#4A4640]">
                    {leadArticle.excerpt}
                  </p>

                  <div className="pt-1">
                    <Link
                      href={`/articles/${leadArticle.slug}`}
                      className="editorial-link tactile-press text-[0.9375rem]"
                    >
                      อ่านเรื่องนี้ต่อ
                    </Link>
                  </div>
                </div>
              </article>
            )}

            <div
              className={`grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3 ${
                leadArticle ? "pt-14" : "pt-2"
              }`}
            >
              {gridArticles.map((article, idx) => {
                const cover = getArticleCover(article.slug);
                return (
                  <article key={article.slug} className="group flex flex-col">
                    <Link href={`/articles/${article.slug}`} className="block overflow-hidden">
                      <CurtainReveal delay={(idx % 3) * 0.07}>
                        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-none bg-[#F2EFE9]">
                          <Image
                            src={cover.src}
                            alt={cover.alt}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="editorial-film object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                          />
                        </div>
                      </CurtainReveal>
                    </Link>

                    <div className="mt-5 flex flex-1 flex-col justify-between space-y-5">
                      <div className="space-y-2.5">
                        <h3 className="font-serif text-[1.3125rem] font-normal leading-[1.42] text-[#191816]">
                          <Link
                            href={`/articles/${article.slug}`}
                            className="transition-colors duration-200 group-hover:text-[#465645]"
                          >
                            {article.title}
                          </Link>
                        </h3>
                        <p className="text-[1.0625rem] font-normal leading-[1.82] text-[#4A4640]">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="flex items-baseline justify-between gap-3 border-t border-[#E5E0D6]/70 pt-3">
                        <span className="text-[0.875rem] text-[#5E5951]">
                          {PILLAR_LABELS[article.pillar].series}
                        </span>
                        <time
                          dateTime={article.publishedAt}
                          className="shrink-0 font-serif text-[0.875rem] text-[#6B655C]"
                        >
                          {formatThaiShortDate(article.publishedAt)}
                        </time>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </motion.div>

          <div className="mt-16 pt-10">
            <HairlineRuleDraw className="mb-10" />
            <div className="flex justify-center">
              <Link href="/articles" className="editorial-link tactile-press text-[0.9375rem]">
                ดูเรื่องเล่าทั้งหมด ({articles.length} เรื่อง)
              </Link>
            </div>
          </div>

          {/* Psychology of Premium Branding: Human Provenance & Editor's Letter Interlude */}
          <aside
            aria-label="บันทึกจากผู้จัดทำ"
            className="mt-16 border border-[#E5E0D6] bg-[#F2EFE9]/75 px-7 py-10 sm:px-12 sm:py-12"
          >
            <div className="mx-auto grid max-w-[960px] grid-cols-1 items-start gap-6 md:grid-cols-12">
              <div className="md:col-span-4">
                <p className="font-serif text-[0.875rem] text-[#8E5634]">
                  บันทึกจากผู้จัดทำ · ที่มาของหอมดีฯ
                </p>
                <h2 className="mt-1.5 font-serif text-[1.5rem] font-normal leading-[1.35] text-[#191816]">
                  พื้นที่เรื่องกลิ่นที่เริ่มจากความอยากเข้าใจ ไม่ใช่การเร่งขาย
                </h2>
              </div>
              <div className="border-l border-[#C48A5A]/70 pl-5 md:col-span-8 md:pl-8">
                <p className="text-[1.125rem] font-normal leading-[1.85] text-[#4A4640]">
                  “หอมดี มีเรื่องเล่า เกิดจากความตั้งใจอยากชวนคุยเรื่องกลิ่นธรรมชาติเหมือนเพื่อนที่ชอบค้นคว้าเล่าให้กันฟัง —
                  ให้คุณเข้าใจที่มาของพืช รู้วิธีใช้ให้พอดีกับเด็ก ผู้ใหญ่ และสัตว์เลี้ยงในบ้าน ก่อนตัดสินใจเลือกกลิ่นใดๆ
                  ในจังหวะที่คุณพร้อมเสมอครับ”
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <span className="font-serif text-[0.9375rem] text-[#6B655C]">
                    — ทีมบรรณาธิการ หอมดี มีเรื่องเล่า (ฉบับอภินันทนาการ 01)
                  </span>
                  <Link href="/about" className="editorial-link tactile-press text-[0.9375rem]">
                    อ่านแนวคิดของเรา
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </div>
  );
}
