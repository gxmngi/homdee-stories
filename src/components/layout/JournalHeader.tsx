"use client";
import { HomdeeMark } from "@/components/ui/HomdeeMark";
import { AmbientSoundButton } from "@/components/ui/AmbientAudio";
import { useSaved } from "@/components/ui/SaveStory";
import Link from "@/components/ui/NavigationLink";
import { LineOaLink } from "@/components/ui/LineOaLink";
import { Bookmark, Search, Menu, X, UserRound } from "lucide-react";
import { useSelectedLayoutSegment } from "next/navigation";
import { useRef } from "react";

const menu = [
  ["/articles", "คลังเรื่องเล่า"],
  ["/#scent-index", "สารบัญกลิ่น"],
  ["/quiz", "แบบสำรวจกลิ่น"],
  ["/about", "เกี่ยวกับเรา"],
] as const;

export function JournalHeader() {
  const savedCount = useSaved().split(",").filter(Boolean).length;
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
        <HomdeeMark />
        <span translate="no">
          HOMDEE<small>หอมดี มีเรื่องเล่า</small>
        </span>
      </Link>
      <nav aria-label="เมนูหลัก">{items}</nav>
      <div className="journal-tools">
        <AmbientSoundButton />
        <Link
          href="/articles#article-search"
          aria-label="ค้นหาเรื่องเล่า"
          onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            const input = document.getElementById("article-search");
            if (location.pathname !== "/articles" || !(input instanceof HTMLInputElement)) return;
            event.preventDefault();
            input.focus({ preventScroll: true });
            input.select();
            input.scrollIntoView({ block: "center" });
          }}
        >
          <Search />
        </Link>
        <Link
          href="/articles?saved=1"
          aria-label={savedCount ? "เรื่องที่บันทึก " + savedCount + " เรื่อง" : "เรื่องที่บันทึก"}
        >
          <Bookmark fill={savedCount ? "currentColor" : "none"} />
        </Link>
        <Link
          href="/member"
          className="header-member"
          aria-label="พื้นที่สมาชิก · เร็ว ๆ นี้"
          title="พื้นที่สมาชิก · เร็ว ๆ นี้"
          aria-current={segment === "member" ? "page" : undefined}
        >
          <UserRound />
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
          <span className="menu-emblem">
            <HomdeeMark />
          </span>
          {items}
          <Link href="/member" aria-current={segment === "member" ? "page" : undefined}>
            พื้นที่สมาชิก · เร็ว ๆ นี้
          </Link>
          <AmbientSoundButton variant="menu" />
          <LineOaLink showIcon>คุยทาง LINE</LineOaLink>
        </div>
      </dialog>
    </header>
  );
}
