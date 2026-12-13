"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import Link from "@/components/ui/NavigationLink";
import { motion } from "motion/react";
import { LineOaLink } from "@/components/ui/LineOaLink";
import { WORKSHOP_ENABLED } from "@/lib/features";
import { CALM_EASE } from "@/lib/motion-tokens";
import { useHydratedReducedMotion } from "@/components/motion/useHydratedReducedMotion";
import {
  calculateScentTone,
  QUIZ_QUESTIONS,
  SCENT_PROFILES,
  type ScentToneId,
} from "@/lib/quiz-data";

export function ScentQuizFlow() {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, ScentToneId>>({});
  const [completedTone, setCompletedTone] = useState<ScentToneId | null>(null);
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useHydratedReducedMotion();

  const panel = useRef<HTMLElement>(null);
  const interacted = useRef(false);
  useEffect(() => {
    if (!interacted.current) return;
    panel.current?.focus({ preventScroll: true });
    if ((panel.current?.getBoundingClientRect().top ?? 0) < 0)
      panel.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [stepIndex, completedTone]);
  const totalQuestions = QUIZ_QUESTIONS.length;
  const currentQuestion = QUIZ_QUESTIONS[stepIndex];

  const handleSelectOption = (questionId: string, tone: ScentToneId) => {
    interacted.current = true;
    const nextAnswers = { ...answers, [questionId]: tone };
    setAnswers(nextAnswers);

    if (stepIndex + 1 < totalQuestions) {
      setStepIndex(stepIndex + 1);
    } else {
      setCompletedTone(calculateScentTone(nextAnswers));
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setStepIndex(0);
    setCompletedTone(null);
    setCopied(false);
  };

  const handleCopyResult = async (tone: ScentToneId) => {
    const profile = SCENT_PROFILES[tone];
    const summary = [
      `Scent Passport — หอมดี มีเรื่องเล่า (Homdee Stories)`,
      `โทนกลิ่นที่เหมาะกับฉัน: ${profile.nameEn} (${profile.nameTh})`,
      `บุคลิกกลิ่น: ${profile.subtitle}`,
      `แนวทางจัดบรรยากาศบ้าน: ${profile.homeAtmosphere}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  if (completedTone) {
    const profile = SCENT_PROFILES[completedTone];

    return (
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: CALM_EASE }}
        className="space-y-12"
      >
        <section
          ref={panel}
          tabIndex={-1}
          aria-label="บัตร Scent Passport ของคุณ"
          className="border border-[var(--color-border-strong)] bg-[var(--color-bg-canvas)] p-6 sm:p-10 space-y-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border-subtle)] pb-4">
            <p className="editorial-meta text-[color:var(--color-text-primary)]">
              พาสปอร์ตกลิ่นหอมดี · ผลสำรวจโทนกลิ่น
            </p>
            <p className="editorial-meta">{profile.nameEn}</p>
          </div>

          <div className="grid items-center gap-8 md:grid-cols-12">
            <div className="space-y-4 md:col-span-7">
              <p className="editorial-meta">โทนกลิ่นที่เข้ากับบรรยากาศของคุณ</p>
              <h2 className="font-serif text-3xl font-normal">
                {profile.nameEn} · {profile.nameTh}
              </h2>
              <p className="font-serif text-lg text-[color:var(--color-clay-text)]">
                {profile.subtitle}
              </p>
              <p className="text-[color:var(--color-text-primary)]">{profile.personality}</p>
            </div>

            <div className="md:col-span-5">
              <Image
                alt={profile.nameTh}
                width={623}
                height={623}
                className="passport-image"
                src={"/story/" + (completedTone === "fresh" ? "citrus" : completedTone) + ".webp"}
              />
            </div>
          </div>

          <div className="grid gap-8 border-t border-[var(--color-border-subtle)] pt-6 md:grid-cols-2">
            <div className="space-y-2">
              <p className="editorial-meta">แนวทางจัดบรรยากาศบ้าน</p>
              <p className="text-[length:var(--font-size-sm)] text-[color:var(--color-text-secondary)]">
                {profile.homeAtmosphere}
              </p>
            </div>

            <div className="space-y-2">
              <p className="editorial-meta">ตัวอย่างโน้ตกลิ่นในตระกูลนี้</p>
              <p className="text-[length:var(--font-size-sm)] text-[color:var(--color-text-primary)]">
                {profile.exampleNotes.join(" · ")}
              </p>
            </div>
          </div>

          <aside className="border border-[var(--color-border-subtle)] bg-[var(--color-surface-warm)] p-5 space-y-1.5">
            <p className="editorial-meta text-[color:var(--color-clay-text)]">ข้อควรระวังเบื้องต้น</p>
            <p className="text-[length:var(--font-size-sm)] text-[color:var(--color-text-primary)]">
              {profile.safetyTip}
            </p>
          </aside>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[var(--color-border-subtle)] pt-5">
            <LineOaLink
              fallbackContentId={profile.contentId}
              prefillMessage={`สวัสดีครับ/ค่ะ ทำแบบสำรวจโทนกลิ่นได้ผลลัพธ์ “${profile.nameEn} (${profile.nameTh})” อยากขอรับคู่มือเพิ่มเติมครับ/ค่ะ`}
              className="btn btn-primary tactile-press"
            >
              คุยกับทีมหอมดีใน LINE เพื่อรับคู่มือเพิ่มเติม →
            </LineOaLink>

            <button
              type="button"
              onClick={() => handleCopyResult(completedTone)}
              className="editorial-link text-[length:var(--font-size-sm)]"
            >
              {copied ? "คัดลอกผลลัพธ์เรียบร้อยแล้ว" : "คัดลอกบัตรผลลัพธ์"}
            </button>

            <button
              type="button"
              onClick={handleRestart}
              className="editorial-link text-[length:var(--font-size-sm)] text-[color:var(--color-text-secondary)]"
            >
              ทำแบบสำรวจอีกครั้ง
            </button>
          </div>
        </section>

        {/* Recommended Next Steps */}
        <section
          className={`grid gap-8 border-t border-[var(--color-border-subtle)] pt-10 ${
            WORKSHOP_ENABLED ? "sm:grid-cols-2" : ""
          }`}
        >
          <div className="space-y-2.5">
            <p className="editorial-meta">บทความแนะนำที่ตรงโทนกลิ่น</p>
            <h3 className="font-serif text-xl font-normal">{profile.recommendedArticleTitle}</h3>
            <Link
              href={`/articles/${profile.recommendedArticleSlug}`}
              className="editorial-link text-[length:var(--font-size-sm)]"
            >
              เปิดอ่านเรื่องเล่านี้ →
            </Link>
          </div>

          {WORKSHOP_ENABLED && (
            <div className="space-y-2.5 sm:border-l sm:border-[var(--color-border-subtle)] sm:pl-8">
              <p className="editorial-meta">ลองดมกลิ่นจริงทั้ง 4 ตระกูล</p>
              <h3 className="font-serif text-xl font-normal">
                เวิร์กช็อป Discover Your Scent (120 นาที)
              </h3>
              <Link href="/workshop" className="editorial-link text-[length:var(--font-size-sm)]">
                ดูรายละเอียดและรอบกิจกรรม
              </Link>
            </div>
          )}
        </section>
      </motion.div>
    );
  }

  if (!currentQuestion) return null;

  const progressPercent = Math.round(((stepIndex + 1) / totalQuestions) * 100);

  return (
    <section ref={panel} tabIndex={-1} aria-label="แบบสำรวจโทนกลิ่น" className="questions">
      <div className="quiz-scene">
        <Image
          fill
          sizes="(max-width: 768px) 100vw,40vw"
          alt=""
          key={stepIndex}
          src={
            [
              "/images/editorial/article-3.jpg",
              "/images/editorial/hero-warm-botanical-table.jpg",
              "/story/floral.webp",
              "/images/editorial/article-home-light.jpg",
              "/story/woody.webp",
            ][stepIndex] ?? "/story/hero.webp"
          }
        />
      </div>
      <div className="space-y-5">
        {/* Minimal Hairline Progress Indicator */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="editorial-meta">
              คำถามข้อที่ 0{stepIndex + 1} / 0{totalQuestions}
            </span>
            <span className="editorial-meta">{progressPercent}%</span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={stepIndex + 1}
            aria-valuemin={1}
            aria-valuemax={totalQuestions}
            aria-label="ความคืบหน้าแบบสำรวจ"
            className="h-px w-full bg-[var(--color-border-subtle)]"
          >
            <div
              className="h-[2px] bg-[var(--color-border-strong)] transition-[width] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Question & Large Hairline Options with Calm Step Transition */}

        <motion.div
          key={currentQuestion.id}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: CALM_EASE }}
          className="space-y-6"
        >
          <h2 className="font-serif text-[1.625rem] font-normal leading-[1.38] text-balance sm:text-[1.9375rem]">
            {currentQuestion.prompt}
          </h2>

          <div className="divide-y divide-[var(--color-border-subtle)] border-y border-[var(--color-border-subtle)]">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = answers[currentQuestion.id] === option.tone;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleSelectOption(currentQuestion.id, option.tone)}
                  aria-pressed={isSelected}
                  className={`tactile-press group flex min-h-16 w-full items-baseline justify-between gap-3 px-2 py-3 text-left transition-colors duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isSelected
                      ? "bg-[var(--color-surface-warm)]"
                      : "bg-transparent hover:bg-[var(--color-surface-warm)]/70"
                  }`}
                >
                  <div className="space-y-1">
                    <span className="block font-medium text-[color:var(--color-text-primary)] transition-colors group-hover:text-[color:var(--color-olive)]">
                      {option.label}
                    </span>
                    <span className="block text-[length:var(--font-size-sm)] text-[color:var(--color-text-secondary)]">
                      {option.helper}
                    </span>
                  </div>
                  <span className="editorial-meta shrink-0">0{idx + 1}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {stepIndex > 0 && (
          <div>
            <button
              type="button"
              onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
              className="editorial-link tactile-press text-[length:var(--font-size-sm)] text-[color:var(--color-text-secondary)]"
            >
              ← ย้อนกลับไปข้อก่อนหน้า
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
