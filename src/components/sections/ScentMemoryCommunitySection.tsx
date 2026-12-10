"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { CALM_EASE } from "@/lib/motion-tokens";
import { HairlineRuleDraw } from "@/components/motion/EditorialMotionPrimitives";

type PollChoice = "fresh" | "warm";

const STORAGE_KEY = "homdee_scent_poll_v1";

const POLL_OPTIONS: ReadonlyArray<{
  id: PollChoice;
  title: string;
  sensory: string;
  baseVotes: number;
  barColor: string;
}> = [
  {
    id: "fresh",
    title: "สดชื่นยามเช้า — เปลือกส้ม มะกรูด และใบสมุนไพร",
    sensory: "Citrus & Herbal",
    baseVotes: 142,
    barColor: "#465645",
  },
  {
    id: "warm",
    title: "อบอุ่นยามบ่าย — แก่นไม้ซีดาร์ ยางไม้ และดอกไม้ละมุน",
    sensory: "Woody & Soft Floral",
    baseVotes: 126,
    barColor: "#9A6B4C",
  },
] as const;

/**
 * Borderless Editorial Poll breathing on the continuous #FCFBF8 paper canvas.
 * Zero boxy cards, zero AI-generated fake testimonials.
 */
export function ScentMemoryCommunitySection() {
  const [selected, setSelected] = useState<PollChoice | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "fresh" || saved === "warm") {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate poll choice from localStorage after mount
        setSelected(saved);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handleVote = (choice: PollChoice) => {
    setSelected(choice);
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Ignore storage access errors
    }
  };

  const totalVotes =
    POLL_OPTIONS.reduce((sum, item) => sum + item.baseVotes, 0) + (selected ? 1 : 0);

  return (
    <section
      id="scent-community"
      aria-labelledby="scent-community-heading"
      className="bg-[#FCFBF8] pb-20 sm:pb-24"
    >
      <div className="mx-auto max-w-[1260px] px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            <p className="font-serif text-[0.875rem] italic text-[#6B655C]">Reader’s Note</p>
            <h2
              id="scent-community-heading"
              className="font-serif text-[1.5rem] font-normal leading-[1.38] text-[#191816] sm:text-[1.75rem]"
            >
              กลิ่นที่ชวนให้นึกถึงบ้านของคุณ เป็นโทนไหน?
            </h2>
            {selected && (
              <p className="pt-1 text-[1rem] leading-[1.8] text-[#5E5951]">
                ขอบคุณที่ร่วมโหวต —{" "}
                <Link
                  href={`/quiz?mood=${selected === "fresh" ? "fresh" : "woody"}`}
                  className="editorial-link text-[1rem] text-[#191816]"
                >
                  สำรวจโทนกลิ่นละเอียดขึ้นผ่าน Scent Passport →
                </Link>
              </p>
            )}
          </div>

          <div className="divide-y divide-[#E5E0D6] border-y border-[#E5E0D6] lg:col-span-7">
            {POLL_OPTIONS.map((option) => {
              const isPicked = selected === option.id;
              const votes = option.baseVotes + (isPicked ? 1 : 0);
              const percent = Math.round((votes / totalVotes) * 100);

              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isPicked}
                  onClick={() => handleVote(option.id)}
                  className={`tactile-press group block min-h-20 w-full py-5 text-left transition-[padding,border-color,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isPicked
                      ? "border-l-2 border-[#465645] bg-[#F2EFE9]/55 pr-3 pl-4"
                      : "hover:bg-[#F2EFE9]/35"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="space-y-1">
                      <span className="block font-serif text-[0.875rem] italic text-[#6B655C]">
                        {option.sensory}
                      </span>
                      <span className="block font-serif text-[1.1875rem] leading-[1.45] text-[#191816] transition-colors group-hover:text-[#465645]">
                        {option.title}
                      </span>
                    </div>

                    <span className="shrink-0 font-serif text-[1.125rem] text-[#191816]">
                      {selected ? `${percent}%` : "เลือก"}
                    </span>
                  </div>

                  {selected && (
                    <div className="mt-3.5 h-[2px] w-full overflow-hidden bg-[#E5E0D6]">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: percent / 100 }}
                        transition={{ duration: 0.72, ease: CALM_EASE }}
                        style={{
                          transformOrigin: "left center",
                          backgroundColor: option.barColor,
                        }}
                        className="h-full w-full"
                      />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <HairlineRuleDraw className="mt-20" />
      </div>
    </section>
  );
}
