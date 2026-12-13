"use client";
import Image from "next/image";
import Link from "@/components/ui/NavigationLink";
import { useState, useEffect, useRef, useSyncExternalStore, type HTMLAttributes } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Leaf, Pause, Play } from "lucide-react";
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
        ["ห", "อ", "ม", "ดี"],
        ["มี", "เรื่", "อ", "ง", "เล่า"],
      ].map((line, row) => (
        <span className="title-line" key={row} aria-hidden="true">
          {line.map((word, i) => (
            <span key={word} style={{ animationDelay: 270 + row * 330 + i * 68 + "ms" }}>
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
    icon: 2,
  },
  {
    title: "โน้ตกลิ่น",
    heading: "กลิ่นแรกในถ้วยชา",
    copy: "ทำไมกลิ่นแรกที่เราจำได้ ถึงต่างจากกลิ่นที่เหลืออยู่",
    slug: "understanding-natural-scent-notes",
    photo: "/videos/posters/hero-ritual-tea.jpg",
    icon: 0,
  },
  {
    title: "กลิ่นกับบ้าน",
    heading: "บ้านที่อยู่ด้วยกัน",
    copy: "เมื่อคนในบ้านชอบกลิ่นต่างกัน จะเริ่มเลือกจากตรงไหน",
    slug: "shared-home-scent-etiquette",
    photo: "/videos/posters/hero-morning-leaves.jpg",
    icon: 3,
  },
];
const scenes = ["/story/hero.webp", collections[1]!.photo, collections[2]!.photo];
function useSlider(label: string) {
  const [position, set] = useState(0);
  const start = useRef(0);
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
      <button aria-label={label === "season" ? "ฉากก่อนหน้า" : "เรื่องก่อนหน้า"} onClick={() => go(-1)}>
        <ArrowLeft />
      </button>
      <button aria-label={label === "season" ? "ฉากถัดไป" : "เรื่องถัดไป"} onClick={() => go(1)}>
        <ArrowRight />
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
            preload={index === 0 && !banner}
            src={banner ? slide.item.photo : scenes[index]!}
            alt={slide.item.heading}
          />
          {banner && index > 0 && !reduced && (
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
      {banner && index > 0 && !reduced && (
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

const preferenceKey = "homdee-opening-motion";
function readPreference() {
  try {
    return localStorage.getItem(preferenceKey) === "on";
  } catch {
    return false;
  }
}
function subscribePreference(update: () => void) {
  window.addEventListener("storage", update);
  return () => window.removeEventListener("storage", update);
}
export function JournalHome() {
  const saved = useSyncExternalStore(subscribePreference, readPreference, () => false);
  const [choice, setChoice] = useState<boolean | null>(null);
  const enabled = choice ?? saved;
  function toggleOpening() {
    setChoice(!enabled);
    try {
      localStorage.setItem(preferenceKey, enabled ? "off" : "on");
    } catch {
      /* The choice still applies to this page. */
    }
  }

  const hero = useSlider("season");
  return (
    <div className="journal-opening" data-opening-motion={enabled ? "on" : "off"}>
      <section className="hero" {...hero.props} aria-label="เรื่องเด่น">
        <div className="stage">
          <Scene slide={hero} />
        </div>
        <div className="copy">
          <div className="opening-label">
            <div className="eyebrow">HOMDEE STORIES</div>
            <button
              type="button"
              className="opening-switch"
              aria-pressed={enabled}
              aria-label="แอนิเมชันเปิดหน้าแรก"
              onClick={toggleOpening}
            >
              {enabled ? <Pause size={14} /> : <Play size={14} />}
              {enabled ? "ปิดแอนิเมชัน" : "เปิดแอนิเมชัน"}
            </button>
          </div>
          <JournalTitle />
          <p>
            จากเปลือกส้มในมือ ถึงกลิ่นไม้ในบ้าน
            <br />
            อ่านเรื่องกลิ่นธรรมชาติในชีวิตประจำวัน
          </p>
          <div className="actions">
            <Link className="pill" href="/articles">
              <RollingLabel text="เลือกเรื่องอ่าน" />
            </Link>
            <Link className="pill outline" href="/quiz">
              <RollingLabel text="ทำ Quiz" arrow={false} />
            </Link>
          </div>
          <a className="index-jump" href="#scent-index">
            สำรวจ 4 ตระกูลกลิ่น ↓
          </a>
        </div>
        <aside className="season">
          <Link href={"/articles/" + hero.item.slug} aria-live="polite" key={hero.index}>
            <Image width={72} height={72} src={"/story/" + hero.item.icon + ".webp"} alt="" />
            <div>
              เรื่องเด่น<strong>{hero.item.title}</strong>
              <span>อ่านเรื่องนี้ ↗</span>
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
  );
}
