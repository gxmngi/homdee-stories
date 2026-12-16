"use client";
import candle from "../../../public/story/hero.webp";
import Image from "next/image";
import { CALM_EASE, DURATION } from "@/lib/motion-tokens";
import Link from "@/components/ui/NavigationLink";
import { useState, useEffect, useRef, type HTMLAttributes } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Leaf,
  Pause,
  Play,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

function JournalTitle() {
  return (
    <h1 aria-label="หอมดี มีเรื่องเล่า">
      {[
        ["ห", "อ", "ม", "ดี"],
        ["มี", "เรื่", "อ", "ง", "เล่า"],
      ].map((line, row) => (
        <span className="title-line" key={row} aria-hidden="true">
          {line.map((word, i) => (
            <span key={word} style={{ animationDelay: row * 285 + i * 56 + "ms" }}>
              {word}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}

const collections = [
  {
    title: "กลิ่นไม้",
    heading: "มุมพักยามบ่าย",
    copy: ["จัดมุมอ่านหนังสือ", "ด้วยแสงธรรมชาติและกลิ่นไม้"],
    slug: "afternoon-reading-corner-atmosphere",
    photo: "/story/cozy.webp",
    icon: 2,
  },
  {
    title: "โน้ตกลิ่น",
    heading: "กลิ่นแรกในถ้วยชา",
    copy: ["ทำไมกลิ่นแรกที่เราจำได้", "ถึงต่างจากกลิ่นที่เหลืออยู่"],
    slug: "understanding-natural-scent-notes",
    photo: "/videos/posters/hero-ritual-tea.jpg",
    icon: 0,
  },
  {
    title: "กลิ่นกับบ้าน",
    heading: "บ้านที่อยู่ด้วยกัน",
    copy: ["เมื่อแต่ละคนชอบกลิ่นต่างกัน", "จะเลือกกลิ่นให้บ้านอย่างไร"],
    slug: "shared-home-scent-etiquette",
    photo: "/videos/posters/hero-morning-leaves.jpg",
    icon: 3,
  },
];
const scenes = [candle.src, collections[1]!.photo, collections[2]!.photo];
function useSlider(label: string) {
  const [position, set] = useState(0);
  const start = useRef({ x: 0, y: 0 });
  const [dir, direction] = useState(1);
  const index = ((position % 3) + 3) % 3;
  const pending = useRef(0);
  async function go(d: number) {
    const target = (pending.current += d);
    const next = ((target % 3) + 3) % 3;
    const img = new window.Image();
    img.src = label === "season" ? scenes[next]! : collections[next]!.photo;
    try {
      await img.decode();
    } catch {
      if (pending.current === target) pending.current = position;
      return;
    }
    if (pending.current === target) {
      direction(d);
      set(target);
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
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    },
  };
  const controls = (
    <div className="slide-controls">
      <button
        className="round-control round-control--warm"
        type="button"
        aria-label={label === "season" ? "ฉากก่อนหน้า" : "เรื่องก่อนหน้า"}
        onClick={() => go(-1)}
      >
        <ArrowLeft aria-hidden="true" />
      </button>
      <button
        className="round-control"
        type="button"
        aria-label={label === "season" ? "ฉากถัดไป" : "เรื่องถัดไป"}
        onClick={() => go(1)}
      >
        <ArrowRight aria-hidden="true" />
      </button>
    </div>
  );
  return { index, dir, props, controls, item: collections[index]! };
}
function Scene({
  slide,
  banner = false,
}: {
  slide: ReturnType<typeof useSlider>;
  banner?: boolean;
}) {
  const reduced = useReducedMotion();
  const { index, dir } = slide;
  const video = useRef<HTMLVideoElement>(null);
  const [paused, pause] = useState(false);
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting && !paused && !reduced) void el.play().catch(() => pause(true));
      else el.pause();
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      el.pause();
    };
  }, [index, paused, reduced]);
  return (
    <>
      <AnimatePresence initial={false} custom={dir}>
        <motion.div
          className={"scene s" + index}
          key={index}
          initial={
            reduced
              ? false
              : { transform: "translate3d(" + dir * 3 + "%,0,0) scale(1.065)", opacity: 0 }
          }
          animate={{ transform: "translate3d(0%,0,0) scale(1)", opacity: 1 }}
          exit="out"
          variants={{
            out: (d: number) => ({
              transform: "translate3d(" + (reduced ? 0 : -d * 3) + "%,0,0) scale(1.015)",
              opacity: 0,
            }),
          }}
          transition={{ duration: reduced ? 0 : DURATION.slide, ease: CALM_EASE }}
        >
          <Image
            unoptimized
            fill
            preload={index === 0 && !banner}
            src={banner ? slide.item.photo : index === 0 ? candle : scenes[index]!}
            placeholder={!banner && index === 0 ? "blur" : "empty"}
            alt={!banner && index === 0 ? "แสงเทียนข้างแจกันดินเผาและผ้าถัก" : slide.item.heading}
          />
          {banner && index > 0 && !reduced && (
            <video
              aria-hidden="true"
              ref={video}
              muted
              loop
              playsInline
              poster={slide.item.photo}
              src={slide.item.photo.replace("/posters", "").replace(".jpg", "-sm.mp4")}
            />
          )}
        </motion.div>
      </AnimatePresence>
      {banner && index > 0 && !reduced && (
        <button
          className="play round-control"
          aria-label={paused ? "เล่นวิดีโอ" : "หยุดวิดีโอ"}
          onClick={() => pause(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      )}
    </>
  );
}
export function JournalHome() {
  const hero = useSlider("season");
  const opening = useRef<HTMLDivElement>(null);
  useEffect(() => {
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
    <div ref={opening} className="journal-opening">
      <section className="hero" {...hero.props} aria-label="เรื่องเด่น">
        <div className="stage">
          <Scene slide={hero} />
        </div>
        <div className="copy">
          <div className="eyebrow story-kicker">บันทึกกลิ่นธรรมชาติ</div>
          <JournalTitle />
          <p>
            จากเปลือกส้มในมือ <span className="thai-phrase">ถึงกลิ่นไม้ในบ้าน</span>
            <br />
            ชวนสังเกตกลิ่นเล็ก ๆ ในแต่ละวัน
          </p>
          <div className="actions">
            <Link className="btn btn-primary" href="/articles">
              เลือกเรื่องอ่าน <ArrowRight aria-hidden="true" />
            </Link>
            <Link className="btn" href="/quiz">
              ทำ Quiz
            </Link>
          </div>
          <a className="index-jump" href="#scent-index">
            สำรวจ 4 ตระกูลกลิ่น <ArrowDown aria-hidden="true" />
          </a>
        </div>
        <aside className="season" aria-live="polite" aria-atomic="true">
          <Link href={"/articles/" + hero.item.slug}>
            <Image width={72} height={72} src={"/story/" + hero.item.icon + ".webp"} alt="" />
            <div key={hero.index}>
              เรื่องเด่น<strong>{hero.item.heading}</strong>
              <span>
                อ่านเรื่องนี้ <ArrowUpRight aria-hidden="true" />
              </span>
            </div>
          </Link>
          {hero.controls}
        </aside>
        <aside className="service">
          <div>
            <Link href="/articles?pillar=scent-knowledge">
              <Leaf />
              <span>
                <b>รู้จักกลิ่น</b>เริ่มจากพืชใกล้ตัว
              </span>
            </Link>
          </div>
          <div>
            <Link href="/articles?pillar=myth-safety">
              <BookOpen />
              <span>
                <b>ใช้กลิ่นในบ้าน</b>เรื่องที่ควรรู้
              </span>
            </Link>
          </div>
        </aside>
      </section>
    </div>
  );
}
export function FeaturedStories() {
  const feature = useSlider("เรื่องเล่าจากบ้าน");
  return (
    <section id="featured" {...feature.props}>
      <Scene slide={feature} banner />
      <div className="story-copy" aria-live="polite">
        <div key={feature.index}>
          <span className="story-kicker">เรื่องเล่าจากบ้าน · {feature.item.title}</span>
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
