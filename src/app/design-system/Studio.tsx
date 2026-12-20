"use client";

import { useState, type ReactNode } from "react";
import { HomdeeLoading } from "@/components/ui/HomdeeMark";
import { ArrowRight } from "lucide-react";
import { JournalHome, FeaturedStories } from "@/components/sections/JournalHome";
import { BotanicalIndex } from "@/components/sections/BotanicalIndex";
import { ScentQuizFlow } from "@/components/sections/ScentQuizFlow";
import { DURATION } from "@/lib/motion-tokens";
import Link from "@/components/ui/NavigationLink";
import styles from "./studio.module.css";

const samples = ["สีและตัวอักษร", "ฉากเปิด", "คลังเรื่องเล่า", "แบบสำรวจ", "โลโก้ขณะโหลด"] as const;
const colors = [
  ["cream", "กระดาษ"],
  ["ink", "หมึก"],
  ["sea", "ปุ่มหลัก"],
  ["link-interaction", "ชี้ โฟกัส หรือกดลิงก์"],
  ["fresh", "ซิตรัส"],
  ["floral", "ดอกไม้"],
  ["woody", "เนื้อไม้"],
  ["herbal", "สมุนไพร"],
];

export function Studio({ children }: { children: ReactNode }) {
  const [sample, setSample] = useState<(typeof samples)[number]>(samples[0]);
  const [width, setWidth] = useState(0);
  const [take, setTake] = useState(0);
  return (
    <>
      <div className={styles.tools}>
        <p lang="en">HOMDEE　/　Design System</p>
        <div role="group" aria-label="เลือกตัวอย่าง">
          {samples.map((item) => (
            <button
              key={item}
              aria-pressed={sample === item}
              onClick={() => {
                setSample(item);
                if (item === "โลโก้ขณะโหลด") setTake((n) => n + 1);
              }}
            >
              {item}
            </button>
          ))}
        </div>
        {sample === "ฉากเปิด" && (
          <div role="group" aria-label="ความกว้างสูงสุดของฉาก">
            {[0, 360, 390, 768].map((n) => (
              <button key={n} aria-pressed={width === n} onClick={() => setWidth(n)}>
                {n ? n + " px" : "เต็มพื้นที่"}
              </button>
            ))}
            <button onClick={() => setTake((n) => n + 1)}>เล่นฉากซ้ำ</button>
          </div>
        )}
      </div>
      {sample === "โลโก้ขณะโหลด" && (
        <div className="story-loading">
          <HomdeeLoading key={take} preview label="กำลังเปิดเรื่องเล่า…" />
        </div>
      )}
      {sample === "สีและตัวอักษร" && (
        <div className={styles.sheet}>
          <h1>แสงเช้าที่โต๊ะริมหน้าต่าง</h1>
          <p className={styles.lead}>
            วางแก้วชาไว้ข้างเปลือกส้ม กลิ่นแรกที่ลอยขึ้นมาคือความสดของผิวส้ม พอชาคลายร้อนจึงได้กลิ่นใบชาอ่อน ๆ
          </p>
          <div className={styles.colors}>
            {colors.map(([token, label]) => (
              <div key={token}>
                <div style={{ backgroundColor: "var(--" + token + ")" }} />
                {label}
                <code>--{token}</code>
              </div>
            ))}
          </div>
          <h2>ปุ่มและลิงก์</h2>
          <div className={styles.actions}>
            <Link href="/articles" className="btn btn-primary">
              เลือกเรื่องอ่าน <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link href="/quiz" className="btn">
              ทำ Quiz
            </Link>
            <Link href="/about" className="editorial-link">
              เกี่ยวกับเรา
            </Link>
            <button className="btn" disabled>
              ยังไม่เปิด
            </button>
          </div>
          <p className={styles.note}>ดูปุ่มบนภาพเข้มและลูกศรเปลี่ยนเรื่องในแบนเนอร์ใต้สารบัญกลิ่น</p>
          <p className={styles.note}>
            ลองชี้ที่ภาพหรือชื่อเรื่องใน{" "}
            <Link className="editorial-link" href="/articles">
              คลังเรื่องเล่า
            </Link>{" "}
            หรือใช้ Tab เพื่อดูสีลิงก์เมื่อโฟกัส
          </p>
          <h2>จังหวะการเคลื่อนไหว</h2>
          <p>
            เปลี่ยนคำถาม {DURATION.question * 1000} ms · เปลี่ยนภาพ {DURATION.slide * 1000} ms
          </p>
          <p className={styles.note}>
            ขนาดเริ่มต้นสำหรับเนื้อหา 18px เมนู 16px และคำกำกับ 14px ตัวอย่างใช้การตั้งค่าลดการเคลื่อนไหวของอุปกรณ์
          </p>
        </div>
      )}
      {sample === "ฉากเปิด" && (
        <div className="journal-frame" style={{ maxWidth: width || "100%" }}>
          <JournalHome key={take} />
          <div className="journal-home">
            <BotanicalIndex />
            <FeaturedStories />
          </div>
        </div>
      )}
      {sample === "คลังเรื่องเล่า" && (
        <div className={styles.sheet}>
          <h1 className="archive-heading">คลังเรื่องเล่า</h1>
          <p className={styles.note}>การบันทึกเรื่องจะใช้รายการเดียวกับหน้าเว็บจริงในเบราว์เซอร์นี้</p>
          {children}
        </div>
      )}
      {sample === "แบบสำรวจ" && (
        <div className="survey mx-auto max-w-[1480px] px-[var(--gutter)] pb-16">
          <header className="mb-4 sm:mb-10">
            <h1>แบบสำรวจโทนกลิ่น</h1>
            <p>ลองตอบ 5 ข้อ เพื่อหากลิ่นที่ชอบ</p>
          </header>
          <ScentQuizFlow />
        </div>
      )}
    </>
  );
}
