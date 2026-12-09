"use client";

import { useState } from "react";
import Link from "next/link";
import { EditorialImage } from "@/components/ui/EditorialImage";
import {
  CurtainReveal,
  HairlineRuleDraw,
  MaskedTextReveal,
} from "@/components/motion/EditorialMotionPrimitives";
import { EDITORIAL_PHOTOS } from "@/lib/media";

const SCENT_FAMILIES = [
  {
    index: "01",
    titleEn: "Citrus & Fresh",
    titleTh: "ส้มและเปลือกผลไม้",
    sensoryNotes: "สว่าง · โปร่ง · ตื่นตัว",
    origin: "เปลือกผลไม้ซิตรัสสด — เหมาะกับแสงเช้าและห้องนั่งเล่น",
    photo: EDITORIAL_PHOTOS.scentCitrus,
    href: "/articles?pillar=scent-knowledge",
  },
  {
    index: "02",
    titleEn: "Floral & Soft",
    titleTh: "ดอกไม้และกลีบดอก",
    sensoryNotes: "นุ่มนวล · ละมุน · อ่อนโยน",
    origin: "ช่อดอกไม้ธรรมชาติ — เหมาะกับช่วงเย็นและมุมพักใจ",
    photo: EDITORIAL_PHOTOS.scentFloral,
    href: "/articles?pillar=everyday-lifestyle",
  },
  {
    index: "03",
    titleEn: "Woody & Resin",
    titleTh: "เนื้อไม้และยางไม้",
    sensoryNotes: "อบอุ่น · สงบ · มั่นคง",
    origin: "แก่นไม้และเปลือกไม้ — เหมาะกับมุมอ่านหนังสือยามบ่าย",
    photo: EDITORIAL_PHOTOS.scentWoody,
    href: "/articles?pillar=everyday-lifestyle",
  },
  {
    index: "04",
    titleEn: "Herbal & Mint",
    titleTh: "ใบสมุนไพรสด",
    sensoryNotes: "โปร่งเย็น · สะอาด · สดชื่น",
    origin: "ใบสมุนไพรและกิ่งเขียว — เหมาะกับโต๊ะทำงานระหว่างวัน",
    photo: EDITORIAL_PHOTOS.scentHerbal,
    href: "/articles?pillar=myth-safety",
  },
] as const;

export function BotanicalScentIndexSection() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      id="scent-index"
      aria-labelledby="scent-index-heading"
      className="border-y border-[#E5E0D6] bg-[#F2EFE9] py-18 sm:py-22"
    >
      <div className="mx-auto max-w-[1260px] space-y-12 px-6 md:px-12">
        <div className="grid items-end gap-5 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-7">
            <p className="text-[0.875rem] tracking-[0.06em] text-[#5E5951]">สารบัญพืชหอม</p>
            <h2 id="scent-index-heading" className="text-[#191816]">
              <MaskedTextReveal>รู้จัก 4 ตระกูลกลิ่นจากพืชธรรมชาติ</MaskedTextReveal>
            </h2>
          </div>
          <p className="text-[1.125rem] font-normal leading-[1.85] text-[#4A4640] lg:col-span-5">
            แต่ละตระกูลกลิ่นมาจากส่วนต่างๆ ของพืช ตั้งแต่เปลือกผลไม้ กลีบดอก แก่นไม้ จนถึงใบสมุนไพร
            ให้จังหวะและบรรยากาศในบ้านที่แตกต่างกัน
          </p>
        </div>

        <HairlineRuleDraw className="bg-[#DED8CC]" />

        {/* Interactive Sensory Spotlight Grid */}
        <div
          onMouseLeave={() => setHoveredIdx(null)}
          className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4"
        >
          {SCENT_FAMILIES.map((family, idx) => {
            const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;
            return (
              <Link
                key={family.index}
                href={family.href}
                onMouseEnter={() => setHoveredIdx(idx)}
                onFocus={() => setHoveredIdx(idx)}
                onBlur={() => setHoveredIdx(null)}
                className={`tactile-press group block space-y-4 no-underline transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isDimmed ? "opacity-65" : "opacity-100"
                }`}
              >
                <CurtainReveal delay={idx * 0.08}>
                  <EditorialImage
                    photo={family.photo}
                    aspect="3/4"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </CurtainReveal>
                <div className="relative space-y-2 border-t border-[#DED8CC] pt-4">
                  {/* Sweeping hairline rule on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-px right-0 left-0 h-px origin-left scale-x-0 bg-[#191816] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                  />
                  <p className="flex items-baseline justify-between font-serif text-[0.9375rem] text-[#5E5951]">
                    <span>{family.titleEn}</span>
                    <span className="text-[#6B655C]">{family.index}</span>
                  </p>
                  <h3 className="font-serif text-[1.3125rem] font-normal leading-[1.38] text-[#191816] transition-colors duration-250 group-hover:text-[#465645]">
                    {family.titleTh}
                  </h3>
                  <p className="text-[0.875rem] font-medium tracking-[0.03em] text-[#7E5438] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5">
                    {family.sensoryNotes}
                  </p>
                  <p className="text-[1rem] font-normal leading-[1.78] text-[#4A4640]">
                    {family.origin}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
