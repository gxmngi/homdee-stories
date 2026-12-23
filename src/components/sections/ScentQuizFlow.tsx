"use client";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { PassportShare } from "./PassportShare";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import Link from "@/components/ui/NavigationLink";
import { motion } from "motion/react";
import { LineOaLink } from "@/components/ui/LineOaLink";
import { ThaiPhrases } from "@/components/ui/ThaiText";
import { WORKSHOP_ENABLED } from "@/lib/features";
import { CALM_EASE } from "@/lib/motion-tokens";
import { useHydratedReducedMotion } from "@/components/motion/useHydratedReducedMotion";
import {
  calculateScentTone,
  QUIZ_QUESTIONS,
  SCENT_PROFILES,
  type ScentToneId,
} from "@/lib/quiz-data";

const scenes = [
  { src: "/story/cozy.webp", position: "76% center" },
  { src: "/story/tea.webp", position: "74% center" },
  { src: "/story/shared-home.webp", position: "74% center" },
  { src: "/images/editorial/article-3.jpg", position: "50% center" },
  { src: "/images/editorial/article-home-warm.jpg", position: "50% 58%" },
] as const;

function QuizScene({ step }: { step: number }) {
  const [printed, setPrinted] = useState(0);
  // Keep the last photograph mounted until its successor has finished fading in.
  return (
    <div className="quiz-scene">
      {(printed === step ? [step] : [printed, step]).map((index) => {
        const scene = scenes[index];
        return (
          <Image
            key={index}
            fill
            sizes="(max-width: 767px) 100vw,40vw"
            style={{ objectPosition: scene?.position ?? "center" }}
            alt=""
            loading="eager"
            src={scene?.src ?? "/story/hero.webp"}
            onLoad={(event) => {
              const image = event.currentTarget;
              if (index === printed || !image.isConnected) return;
              image.dataset.arriving = "true";
              Promise.allSettled(image.getAnimations().map((animation) => animation.finished)).then(
                () => {
                  if (image.isConnected) setPrinted(index);
                }
              );
            }}
          />
        );
      })}
    </div>
  );
}

export function ScentQuizFlow() {
  const [stepIndex, setStepIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [answers, setAnswers] = useState<Record<string, ScentToneId>>({});
  const [completedTone, setCompletedTone] = useState<ScentToneId | null>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copying" | "copied" | "failed">("idle");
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
      setDirection(1);
      setStepIndex(stepIndex + 1);
    } else {
      setCompletedTone(calculateScentTone(nextAnswers));
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setDirection(1);
    setStepIndex(0);
    setCompletedTone(null);
    setCopyStatus("idle");
  };

  const handleCopyResult = async (summary: string) => {
    const result = panel.current;
    setCopyStatus("copying");
    try {
      await navigator.clipboard.writeText(summary);
      if (panel.current === result) setCopyStatus("copied");
    } catch {
      if (panel.current === result) setCopyStatus("failed");
    }
  };

  if (completedTone) {
    const profile = SCENT_PROFILES[completedTone];
    const summary = [
      `Scent Passport — หอมดี มีเรื่องเล่า (Homdee Stories)`,
      `โทนกลิ่นที่เหมาะกับฉัน: ${profile.nameEn} (${profile.nameTh})`,
      `บุคลิกกลิ่น: ${profile.subtitle}`,
      `แนวทางจัดบรรยากาศบ้าน: ${profile.homeAtmosphere}`,
    ].join("\n");

    return (
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.72, ease: CALM_EASE }}
        className="space-y-12"
      >
        <section
          ref={panel}
          tabIndex={-1}
          aria-label="บัตร Scent Passport ของคุณ"
          aria-describedby="scent-result"
          data-tone={completedTone}
          className="passport space-y-6"
        >
          <div className="grid items-center gap-6 md:grid-cols-12">
            <div className="space-y-3 md:col-span-7">
              <p className="editorial-meta">พาสปอร์ตกลิ่นหอมดี</p>
              <h2 id="scent-result" className="text-balance">
                {profile.nameTh} <em lang="en">{profile.nameEn}</em>
              </h2>
              <p className="text-balance font-serif text-lg text-[color:var(--color-clay-text)]">
                {profile.subtitle}
              </p>
              <p className="text-[color:var(--color-text-primary)]">{profile.personality}</p>
              <div className="mt-5 border-t border-[var(--color-border-subtle)] pt-4">
                <h3 className="text-balance font-serif text-lg font-medium">
                  {profile.recommendedArticleTitle}
                </h3>
                <Link
                  href={`/articles/${profile.recommendedArticleSlug}`}
                  className="editorial-link"
                >
                  เปิดอ่านเรื่องเล่านี้ <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="md:col-span-5">
              <Image
                alt=""
                sizes="(max-width: 767px) 90vw, 35vw"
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
              showIcon
              fallbackContentId={profile.contentId}
              prefillMessage={`สวัสดีครับ/ค่ะ ทำแบบสำรวจโทนกลิ่นได้ผลลัพธ์ “${profile.nameEn} (${profile.nameTh})” อยากขอรับคู่มือเพิ่มเติมครับ/ค่ะ`}
              className="btn btn-primary"
            >
              ขอคู่มือเพิ่มเติมทาง LINE
            </LineOaLink>

            <PassportShare key={completedTone} tone={completedTone} />
            <button
              type="button"
              disabled={copyStatus === "copying"}
              onClick={() => handleCopyResult(summary)}
              className="btn"
            >
              คัดลอกบัตรผลลัพธ์
            </button>

            <button
              type="button"
              onClick={handleRestart}
              className="editorial-link text-[length:var(--font-size-sm)] text-[color:var(--color-text-secondary)]"
            >
              ทำแบบสำรวจอีกครั้ง
            </button>
            <p role="status" aria-live="polite" className="w-full text-base empty:sr-only">
              {copyStatus === "copied" && "คัดลอกผลลัพธ์แล้ว"}
              {copyStatus === "failed" && "คัดลอกไม่สำเร็จ ลองเลือกข้อความด้านล่างแล้วคัดลอกเอง"}
            </p>
            {copyStatus === "failed" && (
              <textarea
                aria-label="ข้อความผลสำรวจสำหรับคัดลอก"
                className="w-full rounded border border-[var(--sea)] p-3 text-base"
                readOnly
                rows={5}
                value={summary}
                onFocus={(event) => event.currentTarget.select()}
              />
            )}
          </div>
        </section>

        {WORKSHOP_ENABLED && (
          <section className="space-y-2.5 border-t border-[var(--color-border-subtle)] pt-10">
            <p className="editorial-meta">ลองดมกลิ่นจริงทั้ง 4 ตระกูล</p>
            <h3 className="font-serif text-xl font-normal">
              เวิร์กช็อป Discover Your Scent (120 นาที)
            </h3>
            <Link href="/workshop" className="editorial-link text-[length:var(--font-size-sm)]">
              ดูรายละเอียดและรอบกิจกรรม
            </Link>
          </section>
        )}
      </motion.div>
    );
  }

  if (!currentQuestion) return null;

  return (
    <section
      ref={panel}
      tabIndex={-1}
      aria-label="แบบสำรวจโทนกลิ่น"
      aria-describedby="scent-question"
      className="questions"
    >
      <QuizScene step={stepIndex} />
      <div className="space-y-3 sm:space-y-5">
        <div className="flex items-center gap-4">
          <span className="editorial-meta shrink-0">
            ข้อ {stepIndex + 1} จาก {totalQuestions}
          </span>
          <div
            role="progressbar"
            aria-valuenow={stepIndex + 1}
            aria-valuemin={1}
            aria-valuemax={totalQuestions}
            aria-label="ความคืบหน้าแบบสำรวจ"
            className="h-px w-full bg-[var(--color-border-subtle)]"
          >
            <div
              className="h-[2px] origin-left motion-safe:transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `scaleX(${(stepIndex + 1) / totalQuestions})` }}
            />
          </div>
        </div>

        <motion.div
          key={currentQuestion.id}
          initial={
            prefersReducedMotion || stepIndex === 0 ? false : { opacity: 0, x: direction * 14 }
          }
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: CALM_EASE }}
          className="space-y-3 sm:space-y-6"
        >
          <h2 id="scent-question" className="text-balance">
            {currentQuestion.prompt}
          </h2>

          <div className="divide-y divide-[var(--color-border-subtle)] border-y border-[var(--color-border-subtle)]">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = answers[currentQuestion.id] === option.tone;
              return (
                <motion.button
                  key={option.id}
                  type="button"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.32,
                    delay: prefersReducedMotion ? 0 : idx * 0.045,
                    ease: CALM_EASE,
                  }}
                  onClick={() => handleSelectOption(currentQuestion.id, option.tone)}
                  aria-pressed={isSelected}
                  className="scent-choice group"
                >
                  <span className="block space-y-0.5">
                    <span className="block text-balance font-medium text-[color:var(--ink)] transition-colors group-hover:text-[color:var(--sea)]">
                      <ThaiPhrases text={option.label} />
                    </span>
                    <span className="block text-[length:var(--font-size-sm)] text-[color:var(--color-text-secondary)]">
                      {option.helper}
                    </span>
                  </span>
                  <span className="choice-mark" aria-hidden="true" />
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {stepIndex > 0 && (
          <div>
            <button
              type="button"
              onClick={() => {
                setDirection(-1);
                setStepIndex((prev) => Math.max(0, prev - 1));
              }}
              className="editorial-link tactile-press text-[length:var(--font-size-sm)] text-[color:var(--color-text-secondary)]"
            >
              <ArrowLeft size={18} aria-hidden="true" /> ย้อนกลับไปข้อก่อนหน้า
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
