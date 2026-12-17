"use client";
import { CitrusSprig } from "@/components/ui/CitrusSprig";
import Link from "@/components/ui/NavigationLink";
import { LineOaLink } from "@/components/ui/LineOaLink";
import { Bookmark, Search, Menu, X } from "lucide-react";
import { useSelectedLayoutSegment } from "next/navigation";
import { useRef } from "react";

const menu = [
  ["/articles", "คลังเรื่องเล่า"],
  ["/#scent-index", "สารบัญกลิ่น"],
  ["/quiz", "แบบสำรวจกลิ่น"],
  ["/about", "เกี่ยวกับเรา"],
] as const;

export function JournalHeader() {
  const segment = useSelectedLayoutSegment();
  const dialog = useRef<HTMLDialogElement>(null);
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
          <path fill="var(--cream)" d="M17 15Q13 9 22 8q0 6-5 7" />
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
        <LineOaLink showIcon className="header-line">
          คุยทาง LINE
        </LineOaLink>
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
          <CitrusSprig />
          {items}
          <LineOaLink showIcon>คุยทาง LINE</LineOaLink>
        </div>
      </dialog>
    </header>
  );
}
