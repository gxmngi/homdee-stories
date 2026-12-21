"use client";
import candle from "../../../public/story/hero.webp";
import Image from "next/image";
import { BREATHE_EASE, DURATION } from "@/lib/motion-tokens";
import Link from "@/components/ui/NavigationLink";
import { useState, useEffect, useRef, type HTMLAttributes } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useHydratedReducedMotion } from "@/components/motion/useHydratedReducedMotion";

import { collections } from "@/lib/featured-stories";
function wrap(value: number) {
  return ((value % collections.length) + collections.length) % collections.length;
}
function useSlider(label: string) {
  const [{ position, revision }, set] = useState({ position: 0, revision: 0 });
  const start = useRef({ x: 0, y: 0 });
  const [dir, direction] = useState(1);
  const index = wrap(position);
  const pending = useRef(0);
  async function go(d: number) {
    const target = (pending.current += d);
    const next = wrap(target);
    const img = new window.Image();
    img.src = collections[next]!.photo;
    try {
      await img.decode();
    } catch {
      if (pending.current === target) pending.current = position;
      return;
    }
    if (pending.current === target) {
      direction(d);
      set((previous) => ({ position: target, revision: previous.revision + 1 }));
    }
  }
  const props: HTMLAttributes<HTMLElement> = {
    "aria-label": label,
    onTouchStart: (e) => {
      const touch = e.touches[0]!;
      start.current = { x: touch.clientX, y: touch.clientY };
    },
    onTouchEnd: (e) => {
      const touch = e.changedTouches[0]!;
      const dx = touch.clientX - start.current.x;
      if (Math.abs(touch.clientY - start.current.y) >= Math.abs(dx)) return;
      if (Math.abs(dx) > 55) go(dx < 0 ? 1 : -1);
    },
    onKeyDown: (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      void go(e.key === "ArrowRight" ? 1 : -1);
    },
  };
  const controls = (
    <div className="slide-controls">
      <button
        className="round-control round-control--warm"
        type="button"
        aria-label="เรื่องก่อนหน้า"
        onClick={() => go(-1)}
      >
        <ArrowLeft aria-hidden="true" />
      </button>
      <button className="round-control" type="button" aria-label="เรื่องถัดไป" onClick={() => go(1)}>
        <ArrowRight aria-hidden="true" />
      </button>
      <span className="film-count" aria-hidden="true">
        <span key={index}>{String(index + 1).padStart(2, "0")}</span>
        <i>
          <b style={{ transform: "scaleX(" + (index + 1) / collections.length + ")" }} />
        </i>
        {String(collections.length).padStart(2, "0")}
      </span>
    </div>
  );
  return { index, revision, dir, props, controls, item: collections[index]! };
}
function Scene({ slide }: { slide: ReturnType<typeof useSlider> }) {
  const reduced = useHydratedReducedMotion();
  const { index, dir } = slide;
  const transition = { duration: reduced ? 0 : DURATION.slide, ease: BREATHE_EASE };
  const frame = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = frame.current;
    if (!el || reduced || index === 0) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(!!entry?.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, [index, slide.revision, reduced]);
  return (
    <>
      <AnimatePresence initial={false} custom={dir}>
        <motion.div
          className="scene"
          ref={frame}
          key={slide.revision}
          initial={reduced ? false : { x: dir * 100 + "%" }}
          animate={{ x: "0%" }}
          exit={{ x: "0%" }}
          transition={transition}
        >
          {/* Keep the outgoing image full width so separate animation frames cannot expose a seam. */}
          <motion.div
            className="film-print"
            initial={reduced ? false : { x: -dir * 84 + "%", scale: 1.055 }}
            animate={{ x: "0%", scale: 1 }}
            exit="leave"
            variants={{
              leave: (d: number) => ({
                x: (reduced ? 0 : -d * 2) + "%",
                scale: reduced ? 1 : 1.055,
              }),
            }}
            transition={transition}
          >
            <Image
              fill
              sizes="(max-width: 700px) 100vw, 92vw"
              src={slide.item.photo}
              alt=""
              className={index > 0 && !reduced ? "story-drift" : undefined}
              style={{ animationPlayState: visible ? "running" : "paused" }}
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </>
  );
}
const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;
const STAGE_EASE = [0.19, 1, 0.22, 1] as const;

let hasPlayedHeroIntro = false;

export function JournalHome() {
  const reduced = useHydratedReducedMotion();
  const [isRevisit] = useState(() => hasPlayedHeroIntro);
  const [isHashJump, setIsHashJump] = useState(false);

  useEffect(() => {
    hasPlayedHeroIntro = true;
    const checkHash = () => {
      if (window.location.hash === "#scent-index") {
        setIsHashJump(true);
      }
    };
    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, []);

  const skipMotion = Boolean(reduced) || isHashJump;
  const pace = isRevisit ? 0.62 : 1;

  return (
    <div className="journal-opening" data-revisit={isRevisit ? "true" : undefined}>
      <section className="hero" aria-labelledby="journal-title">
        <div className="stage">
          <motion.div
            className="stage-unveil"
            initial={skipMotion ? false : { clipPath: "inset(0 0 0 100%)" }}
            animate={{ clipPath: "inset(0 0 0 0%)" }}
            transition={{
              duration: skipMotion ? 0 : 1.55 * pace,
              delay: skipMotion ? 0 : 0.16 * pace,
              ease: STAGE_EASE,
            }}
          >
            <motion.div
              className="stage-scale"
              initial={skipMotion ? false : { scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{
                duration: skipMotion ? 0 : 2.1 * pace,
                delay: skipMotion ? 0 : 0.16 * pace,
                ease: STAGE_EASE,
              }}
            >
              <Image
                src={candle}
                alt="แสงเทียนข้างแจกันดินเผาและผ้าถัก"
                fill
                preload
                sizes="(max-width:700px) 100vw, 80vw"
                placeholder="blur"
              />
            </motion.div>
          </motion.div>
        </div>
        <div className="copy">
          <motion.p
            className="hero-eyebrow"
            lang="en"
            initial={skipMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: skipMotion ? 0 : 0.7 * pace,
              delay: skipMotion ? 0 : 0.08 * pace,
              ease: LUXURY_EASE,
            }}
          >
            HOMDEE STORIES
          </motion.p>
          <h1 id="journal-title">
            <span className="line-mask">
              <motion.span
                initial={skipMotion ? false : { y: "112%", opacity: 0.001 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: skipMotion ? 0 : 1.0 * pace,
                  delay: skipMotion ? 0 : 0.24 * pace,
                  ease: LUXURY_EASE,
                }}
              >
                หอมดี
              </motion.span>
            </span>{" "}
            <span className="line-mask">
              <motion.span
                initial={skipMotion ? false : { y: "112%", opacity: 0.001 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: skipMotion ? 0 : 1.0 * pace,
                  delay: skipMotion ? 0 : 0.4 * pace,
                  ease: LUXURY_EASE,
                }}
              >
                มีเรื่องเล่า
              </motion.span>
            </span>
          </h1>
          <p className="hero-lead">
            <span className="line-mask">
              <motion.span
                initial={skipMotion ? false : { y: "112%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: skipMotion ? 0 : 0.85 * pace,
                  delay: skipMotion ? 0 : 0.6 * pace,
                  ease: LUXURY_EASE,
                }}
              >
                บันทึกกลิ่นธรรมชาติในบ้าน
              </motion.span>
            </span>
            <span className="line-mask">
              <motion.span
                initial={skipMotion ? false : { y: "112%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: skipMotion ? 0 : 0.85 * pace,
                  delay: skipMotion ? 0 : 0.74 * pace,
                  ease: LUXURY_EASE,
                }}
              >
                จากผิวส้มในมือ ถึงกลิ่นตู้ไม้เก่า
              </motion.span>
            </span>
          </p>
          <motion.div
            className="actions"
            initial={skipMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: skipMotion ? 0 : 0.72 * pace,
              delay: skipMotion ? 0 : 0.88 * pace,
              ease: LUXURY_EASE,
            }}
          >
            <Link className="btn btn-primary btn-slot" href="/articles">
              <span className="btn-slot-track">
                <span className="btn-slot-face">
                  เลือกเรื่องอ่าน <ArrowRight aria-hidden="true" />
                </span>
                <span className="btn-slot-face" aria-hidden="true">
                  เลือกเรื่องอ่าน <ArrowRight aria-hidden="true" />
                </span>
              </span>
            </Link>
            <Link className="quiz-link" href="/quiz">
              ทำแบบสำรวจกลิ่น
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
export function FeaturedStories() {
  const feature = useSlider("เรื่องเล่าจากบ้าน");
  return (
    <section
      id="featured"
      data-slide={feature.index}
      data-direction={feature.dir}
      {...feature.props}
    >
      <Scene slide={feature} />
      <div className="story-copy" aria-live="polite">
        <div key={feature.revision}>
          <span className="story-kicker">{feature.item.title}</span>
          <h2>{feature.item.heading}</h2>
          <p>
            {feature.item.copy[0]}
            <br />
            {feature.item.copy[1]}
          </p>
        </div>
        <Link className="btn btn-light" href={"/articles/" + feature.item.slug}>
          อ่านเรื่องนี้ <ArrowRight aria-hidden="true" />
        </Link>
      </div>
      {feature.controls}
    </section>
  );
}
