"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "@/components/ui/NavigationLink";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
const names = ["Citrus", "Floral", "Woody", "Herbal"] as const;
const families = [
  [
    "ซิตรัส",
    "เปลือกส้มที่เพิ่งปอก ให้กลิ่นสดใสอมขมเล็กน้อย ลองสังเกตว่ากลิ่นเปลี่ยนไปอย่างไรเมื่อวางทิ้งไว้",
    "understanding-natural-scent-notes",
  ],
  [
    "ดอกไม้",
    "กลิ่นหวานนวลของมะลิในเช้าวันใหม่ บางเบาใกล้หน้าต่าง แต่ชัดขึ้นเมื่ออยู่ในห้องเล็ก",
    "shared-home-scent-etiquette",
  ],
  [
    "เนื้อไม้",
    "กลิ่นแห้งอุ่นของไม้จันทน์ ชวนให้นึกถึงชั้นหนังสือและแสงบ่ายที่พาดผ่านพื้นไม้",
    "afternoon-reading-corner-atmosphere",
  ],
  [
    "สมุนไพร",
    "ความเขียวเย็นของใบสะระแหน่ตัดกับกลิ่นอุ่นของชา ลองแยกกลิ่นใบสดออกจากกลิ่นที่ค้างในถ้วย",
    "essential-oil-vs-fragrance-oil",
  ],
] as const;

function Specimen({ index }: { index: number }) {
  return (
    <Image
      src={"/story/" + names[index]!.toLowerCase() + ".webp"}
      width={623}
      height={623}
      alt={["ผิวส้ม", "ดอกมะลิ", "ไม้จันทน์", "ใบสะระแหน่"][index] ?? ""}
    />
  );
}
export function BotanicalIndex() {
  const [{ active, expanded }, setSelection] = useState({ active: 0, expanded: true });
  return (
    <section id="scent-index" aria-label="สารบัญกลิ่น">
      <div>
        <h2>สารบัญกลิ่น</h2>
        {families.map(([label, note, slug], i) => {
          const open = expanded && i === active;
          return (
            <div className="entry" key={label}>
              <button
                aria-expanded={open}
                aria-controls={"note-" + i}
                onClick={(event) => {
                  const row = event.currentTarget;
                  setSelection({ active: i, expanded: !open });
                  requestAnimationFrame(() => {
                    if (row.getBoundingClientRect().top < 0)
                      row.scrollIntoView({ block: "start", behavior: "instant" });
                  });
                }}
              >
                <small>0{i + 1}</small>
                {label}
                <i>{names[i]}</i>
                {open ? <Minus /> : <Plus />}
              </button>
              <div id={"note-" + i} hidden={!open}>
                <Specimen index={i} />
                <p>{note}</p>
                <Link href={"/articles/" + slug}>
                  อ่านเรื่องที่เกี่ยวข้อง <ArrowUpRight />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
      <div aria-hidden="true" className="grid">
        {names.map((name, i) => (
          <div
            key={name}
            className={`col-start-1 row-start-1 motion-safe:transition-opacity motion-safe:duration-500 ${active === i ? "z-10 opacity-100" : "opacity-0"}`}
          >
            <Specimen index={i} />
          </div>
        ))}
      </div>
    </section>
  );
}
