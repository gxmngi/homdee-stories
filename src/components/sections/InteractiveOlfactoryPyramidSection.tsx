"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { EDITORIAL_PHOTOS } from "@/lib/media";
import { CALM_EASE, TAB_SPRING } from "@/lib/motion-tokens";
import { HairlineRuleDraw, MaskedTextReveal } from "@/components/motion/EditorialMotionPrimitives";
import { useHydratedReducedMotion } from "@/components/motion/useHydratedReducedMotion";

interface NoteLayer {
  id: "top" | "heart" | "base";
  index: string;
  timeWindow: string;
  titleEn: string;
  titleTh: string;
  sensory: string;
  botanicals: string;
  roomMoment: string;
  description: string;
  photo: (typeof EDITORIAL_PHOTOS)[keyof typeof EDITORIAL_PHOTOS];
  points: string;
  labelY: number;
}

const NOTE_LAYERS: readonly [NoteLayer, ...NoteLayer[]] = [
  {
    id: "top",
    index: "01",
    timeWindow: "0–15 นาทีแรก",
    titleEn: "Top Notes",
    titleTh: "กลิ่นต้น — คำทักทายแรกของอากาศ",
    sensory: "สว่าง · โปร่ง · ระเหยไว",
    botanicals: "เปลือกส้ม มะกรูด เลมอน ใบมิ้นต์สด",
    roomMoment: "เปิดหน้าต่างรับแสงเช้า หรือเติมความปลอดโปร่งให้โต๊ะทำงาน",
    description:
      "โมเลกุลกลิ่นที่เบาและเคลื่อนตัวเร็วที่สุด ทำหน้าที่เปิดบรรยากาศให้ห้องรู้สึกสว่างและตื่นตัว ก่อนจะค่อยๆ จางลงอย่างสุภาพเพื่อเปิดทางให้กลิ่นกลาง",
    photo: EDITORIAL_PHOTOS.scentCitrus,
    points: "210,16 142,116 278,116",
    labelY: 86,
  },
  {
    id: "heart",
    index: "02",
    timeWindow: "15–60 นาที",
    titleEn: "Heart Notes",
    titleTh: "กลิ่นกลาง — หัวใจที่ประคองความสมดุล",
    sensory: "นุ่มนวล · ละมุน · กลมกล่อม",
    botanicals: "ดอกลาเวนเดอร์ คาโมมายล์ เจอเรเนียม โรสแมรี",
    roomMoment: "ช่วงเปลี่ยนผ่านหลังเลิกงาน หรือห้องนั่งเล่นยามเย็น",
    description:
      "เมื่อความสดชื่นในตอนต้นอ่อนแรงลง กลิ่นกลางจะค่อยๆ ปรากฏชัดขึ้นและคงตัวนานขึ้น ช่วยเชื่อมโยงบรรยากาศของพื้นที่ให้นุ่มนวลและผ่อนคลาย",
    photo: EDITORIAL_PHOTOS.scentFloral,
    points: "142,116 76,214 344,214 278,116",
    labelY: 174,
  },
  {
    id: "base",
    index: "03",
    timeWindow: "2–6 ชั่วโมง",
    titleEn: "Base Notes",
    titleTh: "กลิ่นฐาน — ความสงบที่หลงเหลืออยู่ท้ายสุด",
    sensory: "อบอุ่น · นิ่งลึก · มั่นคง",
    botanicals: "แก่นไม้ซีดาร์ แซนดัลวูด รากหญ้าแฝก ยางไม้ธรรมชาติ",
    roomMoment: "มุมอ่านหนังสือยามบ่าย หรือช่วงเวลาสงบก่อนเข้านอน",
    description:
      "ส่วนที่เติบโตช้าที่สุดของพืช ให้โครงสร้างกลิ่นที่ลึกและติดทนนานที่สุด ทำหน้าที่เสมือนรากที่ยึดความรู้สึกอบอุ่นไว้ในห้องเงียบๆ",
    photo: EDITORIAL_PHOTOS.scentWoody,
    points: "76,214 12,312 408,312 344,214",
    labelY: 272,
  },
];

export function InteractiveOlfactoryPyramidSection() {
  const [activeId, setActiveId] = useState<NoteLayer["id"]>("top");
  const prefersReducedMotion = useHydratedReducedMotion();
  const activeLayer = NOTE_LAYERS.find((layer) => layer.id === activeId) ?? NOTE_LAYERS[0];

  const handleStepKeyDown = (event: React.KeyboardEvent, idx: number) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      const next = NOTE_LAYERS[(idx + 1) % NOTE_LAYERS.length];
      if (next) setActiveId(next.id);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      const prev = NOTE_LAYERS[(idx - 1 + NOTE_LAYERS.length) % NOTE_LAYERS.length];
      if (prev) setActiveId(prev.id);
    }
  };

  return (
    <section
      id="olfactory-pyramid"
      aria-labelledby="olfactory-pyramid-heading"
      className="bg-[#FCFBF8] py-20 sm:py-26"
    >
      <div className="mx-auto max-w-[1260px] space-y-12 px-6 md:px-12">
        {/* Minimalist Asymmetric Header */}
        <div className="max-w-xl space-y-2.5">
          <p className="font-serif text-[0.9375rem] italic text-[#6B655C]">
            Olfactory Architecture
          </p>
          <h2 id="olfactory-pyramid-heading" className="text-[#191816]">
            <MaskedTextReveal>จังหวะการคลี่คลายของกลิ่น ต้น กลาง และฐาน</MaskedTextReveal>
          </h2>
        </div>

        {/* Left: Architectural 1px SVG Triangle Pyramid + Accessible Tab Strip | Right: Living Botanical Specimen */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col items-center gap-6 lg:col-span-6">
            <svg
              viewBox="0 0 420 328"
              role="img"
              aria-label="แผนภาพพีระมิดโน้ตกลิ่น ต้น กลาง และฐาน"
              className="w-full max-w-[420px] select-none overflow-visible"
            >
              {NOTE_LAYERS.map((layer, idx) => {
                const isActive = layer.id === activeId;
                return (
                  <g
                    key={layer.id}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isActive}
                    aria-label={`${layer.titleEn} ${layer.timeWindow}`}
                    onClick={() => setActiveId(layer.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveId(layer.id);
                      } else {
                        handleStepKeyDown(e, idx);
                      }
                    }}
                    className="cursor-pointer outline-none"
                  >
                    <polygon
                      points={layer.points}
                      fill={isActive ? "#F2EFE9" : "#FCFBF8"}
                      stroke={isActive ? "#191816" : "#CFC8BA"}
                      strokeWidth={isActive ? 1.3 : 0.9}
                      className="transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:fill-[#F6F3EC]"
                    />
                    <text
                      x="210"
                      y={layer.labelY - 12}
                      textAnchor="middle"
                      fill={isActive ? "#7E5438" : "#6B655C"}
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "12.5px",
                        letterSpacing: "0.06em",
                      }}
                    >
                      {layer.index} · {layer.timeWindow}
                    </text>
                    <text
                      x="210"
                      y={layer.labelY + 12}
                      textAnchor="middle"
                      fill="#191816"
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "19px",
                        fontStyle: isActive ? "italic" : "normal",
                      }}
                    >
                      {layer.titleEn}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Accessible 48px Editorial Note Tabs for Effortless Mobile & Keyboard Switching */}
            <div
              role="tablist"
              aria-label="เลือกระดับโน้ตกลิ่น"
              className="flex w-full max-w-[420px] items-center justify-between border-y border-[#E5E0D6]"
            >
              {NOTE_LAYERS.map((layer, idx) => {
                const isActive = layer.id === activeId;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(layer.id)}
                    onKeyDown={(e) => handleStepKeyDown(e, idx)}
                    className={`tactile-press relative inline-flex min-h-12 flex-1 items-center justify-center px-2 text-[0.875rem] transition-colors ${
                      isActive
                        ? "font-medium text-[#191816]"
                        : "text-[#5E5951] hover:text-[#191816]"
                    }`}
                  >
                    <span>
                      <span className="font-serif italic">{layer.index}</span>{" "}
                      {layer.titleEn.split(" ")[0]}
                    </span>
                    {isActive && (
                      <motion.span
                        layoutId="pyramid-note-underline"
                        transition={TAB_SPRING}
                        className="absolute right-2 bottom-0 left-2 h-[1.5px] bg-[#191816]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-none bg-[#F2EFE9]">
                  <AnimatePresence initial={false} mode="sync">
                    <motion.div
                      key={activeLayer.id}
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.56, ease: CALM_EASE }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={activeLayer.photo.src}
                        alt={activeLayer.photo.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="editorial-film object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
                <p className="flex items-center justify-between text-[0.875rem] text-[#6B655C]">
                  <span>{activeLayer.sensory}</span>
                  <span className="font-serif italic">{activeLayer.titleEn}</span>
                </p>
              </div>

              <motion.div
                key={`copy-${activeLayer.id}`}
                initial={prefersReducedMotion ? false : { opacity: 0.25, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: CALM_EASE }}
                className="space-y-4"
              >
                <div className="flex items-baseline justify-between gap-4 border-b border-[#E5E0D6] pb-3">
                  <h3 className="font-serif text-[1.4375rem] font-normal leading-[1.38] text-[#191816]">
                    {activeLayer.titleTh}
                  </h3>
                  <span className="shrink-0 font-serif text-[0.9375rem] italic text-[#7E5438]">
                    {activeLayer.timeWindow}
                  </span>
                </div>

                <p className="text-[1.125rem] font-normal leading-[1.85] text-[#4A4640]">
                  {activeLayer.description}
                </p>

                <dl className="grid grid-cols-1 gap-4 border-y border-[#E5E0D6] py-4 text-[1rem] sm:grid-cols-2 sm:gap-6">
                  <div>
                    <dt className="text-[0.875rem] tracking-[0.04em] text-[#6B655C]">
                      ตัวอย่างพืชหอม
                    </dt>
                    <dd className="mt-1 text-[#191816]">{activeLayer.botanicals}</dd>
                  </div>
                  <div>
                    <dt className="text-[0.875rem] tracking-[0.04em] text-[#6B655C]">
                      จังหวะที่เหมาะกับบ้าน
                    </dt>
                    <dd className="mt-1 text-[#191816]">{activeLayer.roomMoment}</dd>
                  </div>
                </dl>

                <div className="pt-1">
                  <Link
                    href="/articles/understanding-natural-scent-notes"
                    className="editorial-link tactile-press text-[0.9375rem]"
                  >
                    อ่านเรื่องโน้ตกลิ่นฉบับเต็ม
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        <HairlineRuleDraw className="mt-4" />
      </div>
    </section>
  );
}
