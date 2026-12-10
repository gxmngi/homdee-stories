import Link from "next/link";
import { SITE_CONFIG, SOCIAL_PROFILES } from "@/lib/seo";

const JOURNAL_LINKS = [
  { href: "/", label: "หน้าแรก" },
  { href: "/articles", label: "คลังเรื่องเล่า" },
  { href: "/articles?pillar=scent-knowledge", label: "รู้จักกลิ่น" },
  { href: "/articles?pillar=everyday-lifestyle", label: "กลิ่นกับบ้าน" },
  { href: "/articles?pillar=myth-safety", label: "ความปลอดภัย" },
] as const;

const INFO_LINKS = [
  { href: "/quiz", label: "แบบสำรวจกลิ่น" },
  { href: "/contact", label: "เขียนถึงทีมหอมดี" },
  { href: "/about", label: "เกี่ยวกับเรา" },
  { href: "/privacy", label: "ความเป็นส่วนตัว" },
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-[var(--color-surface-deep)] pt-16 pb-12 text-[var(--color-text-on-deep)]">
      <div className="mx-auto max-w-[1260px] space-y-12 px-6 md:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <p className="font-serif text-[1.5rem] text-[#F5F2EB]">{SITE_CONFIG.name}</p>
            <p className="max-w-sm text-[1rem] leading-[1.82] text-[#D7D1C6]">
              พื้นที่อ่านเรื่องกลิ่นจากพืช การอยู่กับกลิ่นในบ้าน และข้อควรระวังสำหรับผู้อ่านทุกวัย
            </p>
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center text-[1rem] text-[#F5F2EB] underline decoration-[#C89B7B] underline-offset-[6px] hover:text-white"
            >
              เขียนถึงทีมหอมดี
            </Link>
          </div>

          <nav aria-label="เรื่องเล่า" className="md:col-span-3">
            <p className="mb-3 text-[0.9375rem] text-[#C89B7B]">เรื่องเล่า</p>
            <ul>
              {JOURNAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-12 items-center text-[0.9375rem] text-[#EAE5DC] hover:text-white hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="ในเว็บและช่องทาง" className="md:col-span-4">
            <p className="mb-3 text-[0.9375rem] text-[#C89B7B]">ในเว็บ</p>
            <ul>
              {INFO_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-12 items-center text-[0.9375rem] text-[#EAE5DC] hover:text-white hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {SOCIAL_PROFILES.map((channel) => (
                <li key={channel.label}>
                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center text-[0.9375rem] text-[#EAE5DC] hover:text-white hover:underline"
                  >
                    {channel.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="space-y-2 border-t border-[#323D34] pt-7 text-[0.9375rem] leading-[1.82] text-[#D7D1C6]">
          <p className="text-[#F5F2EB]">การเปิดเผยบทบาท</p>
          <p className="max-w-[78ch]">
            จัดทำโดยทีมหอมดี มีเรื่องเล่า ผู้แนะนำผลิตภัณฑ์ doTERRA อย่างอิสระ ไม่ใช่เว็บไซต์ทางการของบริษัท
            เนื้อหาให้ความรู้เรื่องกลิ่นและการจัดบรรยากาศบ้าน ไม่ใช่คำแนะนำทางการแพทย์
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#323D34] pt-5 text-[0.875rem] text-[#B9B3A7]">
          <p>
            © 2026 {SITE_CONFIG.name}
          </p>
          <p>ภาพบนเว็บเป็นภาพจาก Pexels เครดิตอยู่ท้ายภาพ</p>
        </div>
      </div>
    </footer>
  );
}
