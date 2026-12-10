import Link from "next/link";
import { LineOaLink } from "@/components/ui/LineOaLink";
import { SITE_CONFIG } from "@/lib/seo";

const JOURNAL_LINKS = [
  { href: "/", label: "หน้าแรก" },
  { href: "/articles", label: "คลังเรื่องเล่า" },
  { href: "/articles?pillar=scent-knowledge", label: "รู้จักกลิ่น" },
  { href: "/articles?pillar=everyday-lifestyle", label: "กลิ่นกับบ้าน" },
  { href: "/articles?pillar=myth-safety", label: "ความปลอดภัย" },
] as const;

const EXPERIENCE_LINKS = [
  { href: "/quiz", label: "แบบสำรวจโทนกลิ่น (2 นาที)" },
  { href: "/workshop", label: "Workshop · Discover Your Scent" },
  { href: "/about", label: "เกี่ยวกับเรา & ความโปร่งใส" },
  { href: "/privacy", label: "นโยบายความเป็นส่วนตัว (PDPA)" },
] as const;

const SOCIAL_CHANNELS = [
  { label: "TikTok", href: "https://www.tiktok.com/@homdee.story" },
  {
    label: "Facebook",
    href: "https://www.facebook.com/people/%E0%B8%AB%E0%B8%AD%E0%B8%A1%E0%B8%94%E0%B8%B5-%E0%B8%A1%E0%B8%B5%E0%B9%80%E0%B8%A3%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B9%80%E0%B8%A5%E0%B9%88%E0%B8%B2/61590656532902/",
  },
  { label: "Instagram", href: "https://www.instagram.com/homdeestories" },
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-[#1C241E] pt-16 pb-12 text-[#EAE5DC]">
      <div className="mx-auto max-w-[1260px] space-y-12 px-6 md:px-12">
        {/* Balanced 4-Column Full-Rail Grid (4 + 3 + 3 + 2) */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Col 1 (4 cols): Brand & Direct LINE */}
          <div className="space-y-4 md:col-span-4">
            <div>
              <p className="font-serif text-[1.5rem] font-normal text-[#F5F2EB]">
                {SITE_CONFIG.name}
              </p>
              <p className="mt-1 text-[0.75rem] font-medium tracking-[0.2em] uppercase text-[#B9B3A7]">
                HOMDEE STORIES · SCENT &amp; LIVING
              </p>
            </div>
            <p className="max-w-sm text-[1rem] leading-[1.82] text-[#D7D1C6]">
              พื้นที่ให้ความรู้เรื่องกลิ่นธรรมชาติ การจัดบรรยากาศบ้าน และข้อควรระวังสำหรับผู้อ่านทุกช่วงวัย
              ตั้งแต่วัยเด็กจนถึงผู้สูงอายุ
            </p>
            <div>
              <LineOaLink
                fallbackContentId="FOOTER-LINE"
                prefillMessage="สวัสดีครับ/ค่ะ สนใจพูดคุยสอบถามเรื่องกลิ่นจากเว็บไซต์หอมดี มีเรื่องเล่า"
                className="inline-flex min-h-12 items-center gap-2 text-[0.9375rem] text-[#F5F2EB] underline decoration-[#C89B7B] decoration-1 underline-offset-[6px] transition-opacity duration-200 hover:opacity-80"
              >
                คุยกับทีมหอมดีทาง LINE OA →
              </LineOaLink>
            </div>
          </div>

          {/* Col 2 (3 cols): JOURNAL */}
          <nav aria-label="หมวดหมู่เรื่องเล่า" className="md:col-span-3">
            <p className="mb-3 text-[0.75rem] font-medium tracking-[0.16em] uppercase text-[#C89B7B]">
              JOURNAL
            </p>
            <ul className="space-y-0">
              {JOURNAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-12 min-w-12 items-center text-[0.9375rem] text-[#EAE5DC] underline-offset-[6px] transition-colors duration-200 hover:text-white hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Col 3 (3 cols): GATHERINGS & INFO */}
          <nav aria-label="กิจกรรมและนโยบาย" className="md:col-span-3">
            <p className="mb-3 text-[0.75rem] font-medium tracking-[0.16em] uppercase text-[#C89B7B]">
              GATHERINGS &amp; INFO
            </p>
            <ul className="space-y-0">
              {EXPERIENCE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-12 min-w-12 items-center text-[0.9375rem] text-[#EAE5DC] underline-offset-[6px] transition-colors duration-200 hover:text-white hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Col 4 (2 cols): CHANNELS */}
          <nav aria-label="ช่องทางติดตามทั้งหมด" className="md:col-span-2">
            <p className="mb-3 text-[0.75rem] font-medium tracking-[0.16em] uppercase text-[#C89B7B]">
              CHANNELS
            </p>
            <ul className="space-y-0">
              {SOCIAL_CHANNELS.map((channel) => (
                <li key={channel.label}>
                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 min-w-12 items-center text-[0.9375rem] text-[#EAE5DC] underline-offset-[6px] transition-colors duration-200 hover:text-white hover:underline"
                  >
                    {channel.label}
                  </a>
                </li>
              ))}
              <li>
                <LineOaLink
                  fallbackContentId="FOOTER-CHANNEL-LINE"
                  prefillMessage="สวัสดีครับ/ค่ะ ติดตามมาจากช่องทางเว็บไซต์หอมดี มีเรื่องเล่า"
                  className="inline-flex min-h-12 min-w-12 items-center text-[0.9375rem] text-[#EAE5DC] underline-offset-[6px] transition-colors duration-200 hover:text-white hover:underline"
                >
                  LINE OA
                </LineOaLink>
              </li>
            </ul>
          </nav>
        </div>

        {/* Transparency Disclosure */}
        <div className="space-y-2 border-t border-[#323D34] pt-7 text-[0.9375rem] leading-[1.82] text-[#D7D1C6]">
          <p className="text-[0.8125rem] font-medium tracking-[0.06em] text-[#F5F2EB]">
            การเปิดเผยบทบาทอย่างโปร่งใส · Transparency Disclosure
          </p>
          <p className="max-w-[78ch]">
            จัดทำโดยทีมหอมดี มีเรื่องเล่า ผู้แนะนำผลิตภัณฑ์ doTERRA อย่างอิสระ ไม่ใช่เว็บไซต์ทางการของบริษัท
            เนื้อหาทั้งหมดบนเว็บไซต์นี้จัดทำขึ้นเพื่อให้ความรู้ด้านกลิ่นธรรมชาติ การจัดบรรยากาศบ้าน
            และข้อควรระวังเบื้องต้นเท่านั้น ไม่ใช่คำแนะนำทางการแพทย์ และไม่มีวัตถุประสงค์เพื่อวินิจฉัย บำบัด หรือรักษาโรค
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#323D34] pt-5 text-[0.8125rem] text-[#B9B3A7]">
          <p>© 2026 หอมดี มีเรื่องเล่า (Homdee Stories)</p>
          <p>ออกแบบเพื่อการอ่านที่สบายตาสำหรับทุกช่วงวัย</p>
        </div>
      </div>
    </footer>
  );
}
