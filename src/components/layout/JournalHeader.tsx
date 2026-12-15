"use client";
import Link from "@/components/ui/NavigationLink";
import { LineOaLink } from "@/components/ui/LineOaLink";
import { Bookmark, Search, Menu, X } from "lucide-react";
import { useSelectedLayoutSegment } from "next/navigation";
import { useRef } from "react";
import { useFontScale } from "./FontScaleContext";

const menu = [
  ["/articles", "คลังเรื่องเล่า"],
  ["/#scent-index", "สารบัญกลิ่น"],
  ["/quiz", "แบบสำรวจกลิ่น"],
  ["/about", "เกี่ยวกับเรา"],
] as const;

const sizes = {
  normal: { label: "ปกติ", mark: "ก", next: "large" },
  large: { label: "ใหญ่", mark: "ก+", next: "xlarge" },
  xlarge: { label: "ใหญ่พิเศษ", mark: "ก++", next: "normal" },
} as const;

export function JournalHeader() {
  const segment = useSelectedLayoutSegment();
  const dialog = useRef<HTMLDialogElement>(null);
  const { scale, setScale } = useFontScale();
  const size = sizes[scale];
  const cycleSize = () => setScale(size.next);
  const items = menu.map(([href, label]) => (
    <Link key={href} href={href} aria-current={href === `/${segment}` ? "location" : undefined}>
      {label}
    </Link>
  ));
  return (
    <header className="journal-header">
      <Link className="identity" href="/" aria-label="หอมดี มีเรื่องเล่า หน้าแรก">
        <svg width="38" height="38" viewBox="0 0 36 36" aria-hidden="true">
          <path fill="currentColor" d="M2 33V14L18 2l16 12v19H23V21a5 5 0 00-10 0v12Z" />
          <path fill="#f7f0eb" d="M17 15Q13 9 22 8q0 6-5 7" />
        </svg>
        <span translate="no">
          HOMDEE<small>หอมดี มีเรื่องเล่า</small>
        </span>
      </Link>
      <nav aria-label="เมนูหลัก">{items}</nav>
      <div className="journal-tools">
        <Link
          href="/articles#article-search"
          aria-label="ค้นหาเรื่องเล่า"
          onClick={() => {
            if (location.pathname === "/articles" && !location.search)
              document.getElementById("article-search")?.focus();
          }}
        >
          <Search />
        </Link>
        <Link href="/articles?saved=1" aria-label="เรื่องที่บันทึก">
          <Bookmark />
        </Link>
        <button
          className="scale-button"
          aria-label="ปรับขนาดตัวอักษร"
          aria-describedby="current-font-size"
          title={`ปรับขนาดตัวอักษรเป็น${sizes[size.next].label}`}
          onClick={cycleSize}
        >
          <span aria-hidden="true">{size.mark}</span>
          <span id="current-font-size" className="sr-only" aria-live="polite">
            ขนาดตัวอักษรปัจจุบัน {size.label}
          </span>
        </button>
        <LineOaLink className="header-line">คุยทาง LINE</LineOaLink>
        <button
          className="open-menu"
          aria-label="เปิดเมนู"
          aria-haspopup="dialog"
          onClick={() => dialog.current?.showModal()}
        >
          <Menu />
        </button>
      </div>
      <dialog
        ref={dialog}
        aria-label="เมนู"
        onClick={(e) => {
          if (e.target === dialog.current || (e.target as Element).closest("a"))
            dialog.current?.close();
        }}
      >
        <div>
          <button aria-label="ปิดเมนู" onClick={() => dialog.current?.close()}>
            <X />
          </button>
          {items}
          <LineOaLink>คุยทาง LINE</LineOaLink>
          <button onClick={cycleSize}>
            ขนาดตัวอักษร · <span aria-live="polite">{size.label}</span>
          </button>
        </div>
      </dialog>
    </header>
  );
}
