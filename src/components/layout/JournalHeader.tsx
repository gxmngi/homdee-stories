"use client";
import Link from "@/components/ui/NavigationLink";
import { LineOaLink } from "@/components/ui/LineOaLink";
import { Bookmark, Search, Menu, X, Type } from "lucide-react";
import { useRef } from "react";
import { useFontScale } from "./FontScaleContext";

const menu = [
  ["/articles", "คลังเรื่องเล่า"],
  ["/#scent-index", "สารบัญกลิ่น"],
  ["/quiz", "แบบสำรวจกลิ่น"],
  ["/about", "เกี่ยวกับเรา"],
] as const;
export function JournalHeader() {
  const dialog = useRef<HTMLDialogElement>(null);
  const { scale, setScale } = useFontScale();
  const items = menu.map(([href, label]) => (
    <Link key={href} href={href}>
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
        <span>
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
          onClick={() =>
            setScale(scale === "normal" ? "large" : scale === "large" ? "xlarge" : "normal")
          }
        >
          <Type />
        </button>
        <LineOaLink className="header-line">คุยทาง LINE</LineOaLink>
        <button
          className="open-menu"
          aria-label="เปิดเมนู"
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
          <button
            onClick={() =>
              setScale(scale === "normal" ? "large" : scale === "large" ? "xlarge" : "normal")
            }
          >
            ขนาดตัวอักษร · {scale === "normal" ? "ปกติ" : scale === "large" ? "ใหญ่" : "ใหญ่พิเศษ"}
          </button>
        </div>
      </dialog>
    </header>
  );
}
