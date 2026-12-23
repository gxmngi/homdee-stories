"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "@/components/ui/NavigationLink";
import { CitrusSprig } from "@/components/ui/CitrusSprig";

const POLL_OPTIONS = [
  {
    id: "fresh",
    photos: ["citrus", "herbal"],
    alt: "ผิวส้มสดกับใบสะระแหน่ในแสงเช้า",
    title: "ผิวส้ม มะกรูด และใบสะระแหน่",
    sensory: "เช้าหลังเปิดหน้าต่าง",
  },
  {
    id: "warm",
    photos: ["woody", "floral"],
    alt: "เนื้อไม้และดอกมะลิสีขาว",
    title: "ไม้ซีดาร์กับกลิ่นดอกไม้อ่อน ๆ",
    sensory: "บ่ายในมุมอ่านหนังสือ",
  },
] as const;

export function ScentMemoryCommunitySection() {
  const [selected, setSelected] = useState<(typeof POLL_OPTIONS)[number] | null>(null);

  return (
    <section id="scent-community" aria-labelledby="scent-community-heading" className="pb-12">
      <div className="mx-auto">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            <CitrusSprig />
            <h2
              id="scent-community-heading"
              className="font-serif text-[1.5rem] font-normal leading-[1.38] text-[color:var(--ink)] sm:text-[1.75rem]"
            >
              วันนี้อยากให้บ้านมีกลิ่นแบบไหน
            </h2>
            <p className="min-h-12 text-base leading-[1.8] text-[var(--sea)]">
              {selected ? (
                <Link href="/quiz" className="editorial-link text-[1rem] text-[color:var(--ink)]">
                  ลองสำรวจกลิ่นที่ชอบ →
                </Link>
              ) : (
                "เลือกกลิ่นเพื่อดูภาพประกอบ"
              )}
            </p>
          </div>

          <div className="scent-picker lg:col-span-7" data-open={!!selected}>
            <div className="divide-y divide-[var(--color-border-subtle)] border-y border-[var(--color-border-subtle)]">
              {POLL_OPTIONS.map((option) => {
                const isPicked = selected === option;

                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isPicked}
                    onClick={() => setSelected(isPicked ? null : option)}
                    className="scent-choice"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="space-y-1">
                        <span className="block font-serif text-[0.875rem] text-[color:var(--color-text-secondary)]">
                          {option.sensory}
                        </span>
                        <span className="block font-serif text-[1.1875rem] leading-[1.45] text-[color:var(--ink)] transition-colors group-hover:text-[color:var(--sea)]">
                          {option.title}
                        </span>
                      </div>

                      <span className="choice-mark" aria-hidden="true" />
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="scent-window-preview">
              {selected && (
                <div
                  key={selected.id}
                  className="scent-diptych"
                  role="img"
                  aria-label={selected.alt}
                >
                  {selected.photos.map((photo) => (
                    <div key={photo}>
                      <Image
                        src={"/story/" + photo + ".webp"}
                        alt=""
                        fill
                        sizes="(max-width: 700px) 48vw, 240px"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
