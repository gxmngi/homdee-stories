"use client";
import candle from "../../../public/story/hero.webp";
import Image from "next/image";
import { BREATHE_EASE, DURATION } from "@/lib/motion-tokens";
import Link from "@/components/ui/NavigationLink";
import { useState, useEffect, useRef, type HTMLAttributes } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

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
  const reduced = useReducedMotion();
  const { index, dir } = slide;
  const transition = { duration: reduced ? 0 : DURATION.slide, ease: BREATHE_EASE };
  const frame = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, pause] = useState(false);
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
              style={{ animationPlayState: visible && !paused ? "running" : "paused" }}
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>
      {index > 0 && !reduced && (
        <button
          className="play round-control"
          aria-label={paused ? "เล่นภาพเคลื่อนไหวต่อ" : "หยุดภาพเคลื่อนไหว"}
          onClick={() => pause(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      )}
    </>
  );
}
let hasPlayedHeroIntro = false;

export function JournalHome() {
  const opening = useRef<HTMLDivElement>(null);
  const [isRevisit] = useState(() => hasPlayedHeroIntro);
  useEffect(() => {
    hasPlayedHeroIntro = true;
    function finishOnJump() {
      if (location.hash !== "#scent-index") return;
      for (const animation of opening.current?.getAnimations({ subtree: true }) ?? []) {
        if (animation instanceof CSSAnimation) animation.finish();
      }
    }
    finishOnJump();
    window.addEventListener("hashchange", finishOnJump);
    return () => window.removeEventListener("hashchange", finishOnJump);
  }, []);
  return (
    <div ref={opening} className="journal-opening" data-revisit={isRevisit ? "true" : undefined}>
      <section className="hero" aria-labelledby="journal-title">
        <div className="stage">
          <Image
            src={candle}
            alt="แสงเทียนข้างแจกันดินเผาและผ้าถัก"
            fill
            preload
            sizes="(max-width:700px) 100vw, 80vw"
            placeholder="blur"
          />
        </div>
        <div className="copy">
          <h1 id="journal-title">
            <span>หอมดี</span> <span>มีเรื่องเล่า</span>
          </h1>
          <p>
            บันทึกกลิ่นธรรมชาติในบ้าน
            <br />
            จากผิวส้มในมือ ถึงกลิ่นตู้ไม้เก่า
          </p>
          <div className="actions">
            <Link className="btn btn-primary" href="/articles">
              เลือกเรื่องอ่าน <ArrowRight aria-hidden="true" />
            </Link>
            <Link className="quiz-link" href="/quiz">
              ทำแบบสำรวจกลิ่น
            </Link>
          </div>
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
