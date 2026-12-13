"use client";
import Image from "next/image";
import Link from "@/components/ui/NavigationLink";
import { useState, useEffect, useRef, type HTMLAttributes } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

function RollingLabel({ text, arrow = true }: { text: string; arrow?: boolean }) {
  return (
    <>
      <span className="roll-label">
        <span>{text}</span>
        <span aria-hidden="true">{text}</span>
      </span>
      {arrow && (
        <span className="roll-icon" aria-hidden="true">
          <ArrowRight />
          <ArrowRight />
        </span>
      )}
    </>
  );
}

function JournalTitle() {
  return (
    <h1 aria-label="หอมดี มีเรื่องเล่า">
      {[
        ["หอม", "ดี"],
        ["มี", "เรื่อง", "เล่า"],
      ].map((line, row) => (
        <span className="title-line" key={row} aria-hidden="true">
          {line.map((word, i) => (
            <span key={word} style={{ animationDelay: 60 + row * 148 + i * 62 + "ms" }}>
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
    copy: "จัดมุมอ่านหนังสือด้วยแสงธรรมชาติและกลิ่นไม้",
    slug: "afternoon-reading-corner-atmosphere",
    photo: "/story/cozy.webp",
  },
  {
    title: "โน้ตกลิ่น",
    heading: "กลิ่นแรกในถ้วยชา",
    copy: "ทำไมกลิ่นแรกที่เราจำได้ ถึงต่างจากกลิ่นที่เหลืออยู่",
    slug: "understanding-natural-scent-notes",
    photo: "/videos/posters/hero-ritual-tea.jpg",
  },
  {
    title: "กลิ่นกับบ้าน",
    heading: "บ้านที่อยู่ด้วยกัน",
    copy: "เมื่อคนในบ้านชอบกลิ่นต่างกัน จะเริ่มเลือกจากตรงไหน",
    slug: "shared-home-scent-etiquette",
    photo: "/videos/posters/hero-morning-leaves.jpg",
  },
];
function useSlider(label: string) {
  const [position, set] = useState(0);
  const start = useRef(0);
  const [dir, direction] = useState(1);
  const count = collections.length;
  const index = ((position % count) + count) % count;
  const pending = useRef(0);
  async function go(d: number) {
    const target = (pending.current += d);
    const next = ((target % count) + count) % count;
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
      set(target);
    }
  }
  const props: HTMLAttributes<HTMLElement> = {
    "aria-label": label,
    onTouchStart: (e) => {
      start.current = e.touches[0]!.clientX;
    },
    onTouchEnd: (e) => {
      const dx = e.changedTouches[0]!.clientX - start.current;
      if (Math.abs(dx) > 55) go(dx < 0 ? 1 : -1);
    },
    onKeyDown: (e) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    },
  };
  const controls = (
    <div className="arrows">
      <button aria-label={"เรื่องก่อนหน้า"} onClick={() => go(-1)}>
        <ArrowLeft />
      </button>
      <button aria-label={"เรื่องถัดไป"} onClick={() => go(1)}>
        <ArrowRight />
      </button>
    </div>
  );
  return { index, dir, props, controls, item: collections[index]! };
}
function Scene({ slide }: { slide: ReturnType<typeof useSlider> }) {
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
              : { transform: "translate3d(" + dir * 4 + "%,0,0) scale(1.05)", opacity: 0 }
          }
          animate={{ transform: "translate3d(0%,0,0) scale(1)", opacity: 1 }}
          exit="out"
          variants={{
            out: (d: number) => ({
              transform: "translate3d(" + (reduced ? 0 : -d * 3) + "%,0,0) scale(1.015)",
              opacity: 0,
            }),
          }}
          transition={{ duration: reduced ? 0 : 0.58, ease: [0.32, 0.06, 0.16, 1] }}
        >
          <Image
            unoptimized
            fill
            preload={index === 0}
            src={slide.item.photo}
            alt={slide.item.heading}
          />
          {index > 0 && !reduced && (
            <video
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
      {index > 0 && !reduced && (
        <button
          className="play"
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
  const feature = useSlider("เรื่องเล่าจากบ้าน");
  return (
    <>
      <section className="mast">
        <div>
          <JournalTitle />
          <p>
            จากเปลือกส้มในครัว ถึงกลิ่นไม้ในมุมอ่านหนังสือ
            <br />
            บันทึกเรื่องกลิ่นธรรมชาติในบ้านของเรา
          </p>
          <div className="actions">
            <Link className="pill" href="/articles">
              <RollingLabel text="เลือกเรื่องอ่าน" />
            </Link>
            <Link href="/quiz">
              ค้นหากลิ่นของคุณ <ArrowUpRight />
            </Link>
          </div>
        </div>
        <Link href="#scent-index" className="specimen">
          <Image width={300} height={165} src="/story/citrus.webp" alt="เปลือกส้ม" />
          <span>
            สารบัญกลิ่น <i>Citrus</i> <ArrowUpRight />
          </span>
        </Link>
      </section>
      <section id="featured" {...feature.props}>
        <Scene slide={feature} />
        <div className="caption" aria-live="polite">
          <div key={feature.index}>
            <span>เรื่องเล่าจากบ้าน　/　{feature.item.title}</span>
            <h2>{feature.item.heading}</h2>
            <p>{feature.item.copy}</p>
          </div>
          <Link href={"/articles/" + feature.item.slug}>
            อ่านเรื่องนี้ <ArrowRight />
          </Link>
        </div>
        <div className="switcher">
          0{feature.index + 1}　/　0{collections.length} {feature.controls}
        </div>
      </section>
    </>
  );
}
