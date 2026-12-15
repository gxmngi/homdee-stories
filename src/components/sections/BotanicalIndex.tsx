"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "@/components/ui/NavigationLink";
import { ArrowRight, ArrowUpRight } from "lucide-react";
const families = [
  {
    name: "citrus",
    label: "ซิตรัส",
    icon: "/story/0.webp",
    alt: "ส้มและผิวส้ม",
    note: "เปลือกส้มที่เพิ่งปอก ให้กลิ่นสดใสอมขมเล็กน้อย ลองสังเกตว่ากลิ่นเปลี่ยนไปอย่างไรเมื่อวางทิ้งไว้",
    slug: "understanding-natural-scent-notes",
  },
  {
    name: "floral",
    label: "ดอกไม้",
    icon: "/story/1.webp",
    alt: "ดอกมะลิ",
    note: "กลิ่นหวานนวลของมะลิในเช้าวันใหม่ บางเบาใกล้หน้าต่าง แต่ชัดขึ้นเมื่ออยู่ในห้องเล็ก",
    slug: "shared-home-scent-etiquette",
  },
  {
    name: "woody",
    label: "เนื้อไม้",
    icon: "/story/2.webp",
    alt: "ไม้จันทน์",
    note: "กลิ่นแห้งอุ่นของไม้จันทน์ ชวนให้นึกถึงชั้นหนังสือและแสงบ่ายที่พาดผ่านพื้นไม้",
    slug: "afternoon-reading-corner-atmosphere",
  },
  {
    name: "herbal",
    label: "สมุนไพร",
    icon: "/story/3.webp",
    alt: "ใบสะระแหน่",
    note: "ความเขียวเย็นของใบสะระแหน่ตัดกับกลิ่นอุ่นของชา ลองแยกกลิ่นใบสดออกจากกลิ่นที่ค้างในถ้วย",
    slug: "essential-oil-vs-fragrance-oil",
  },
] as const;

export function BotanicalIndex() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section id="scent-index" aria-label="สารบัญกลิ่น">
      <h2 className="sr-only">สารบัญกลิ่น</h2>
      <div className="scent-tiles">
        {families.map(({ name, label, icon }, i) => (
          <button
            key={name}
            type="button"
            aria-expanded={active === i}
            aria-controls={"note-" + name}
            onClick={() => {
              if (active === i) return setActive(null);
              setActive(i);
              requestAnimationFrame(() => {
                const panel = document.getElementById("note-" + name);
                if (panel && panel.getBoundingClientRect().bottom > window.innerHeight)
                  panel.scrollIntoView({ block: "nearest" });
              });
            }}
          >
            <Image
              src={icon}
              width={400}
              height={400}
              sizes="(max-width: 700px) 30vw, 14vw"
              alt=""
            />
            <span>
              {label}
              <ArrowRight aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>
      {families.map(({ name, label, alt, note, slug }, i) => (
        <div key={name} id={"note-" + name} hidden={active !== i} className="scent-note">
          {active === i && (
            <>
              <Image
                src={"/story/" + name + ".webp"}
                alt={alt}
                width={623}
                height={623}
                sizes="(max-width: 700px) 100vw, 38vw"
              />
              <div>
                <h3>
                  {label} <i lang="en">{name}</i>
                </h3>
                <p>{note}</p>
                <Link href={"/articles/" + slug}>
                  อ่านเรื่องที่เกี่ยวข้อง <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </>
          )}
        </div>
      ))}
    </section>
  );
}
