import { HomdeeMark } from "@/components/ui/HomdeeMark";
import { BrandIcon } from "@/components/ui/BrandIcon";
import Link from "@/components/ui/NavigationLink";
import { LineOaLink } from "@/components/ui/LineOaLink";
import { SOCIAL_PROFILES } from "@/lib/seo";
import { WORKSHOP_ENABLED } from "@/lib/features";

export function SiteFooter() {
  return (
    <footer className="journal-end">
      <div>
        <Link href="/" className="signature">
          <HomdeeMark /> HOMDEE
        </Link>
        <nav aria-label="อ่านต่อ">
          <Link href="/articles">คลังเรื่องเล่า</Link>
          <Link href="/quiz">แบบสำรวจกลิ่น</Link>
          <Link href="/about">เกี่ยวกับเรา</Link>
          {WORKSHOP_ENABLED && <Link href="/workshop">เวิร์กช็อป</Link>}
        </nav>
        <LineOaLink className="talk" showIcon>
          คุยกับหอมดีทาง LINE
        </LineOaLink>
      </div>
      <p>
        เนื้อหานี้จัดทำเพื่อให้ความรู้เรื่องกลิ่นและการจัดบรรยากาศบ้าน ไม่ใช่คำแนะนำทางการแพทย์{" "}
        <Link href="/about#disclosure">อ่านบทบาทผู้จัดทำ</Link>
      </p>
      <div>
        <small>© 2026 หอมดี มีเรื่องเล่า</small>
        <nav aria-label="ช่องทางติดตาม">
          <div className="social-marks">
            {SOCIAL_PROFILES.map((s) => (
              <a href={s.href} key={s.label} aria-label={s.label} title={s.label}>
                <BrandIcon name={s.label} />
              </a>
            ))}
          </div>
          <Link href="/privacy">ความเป็นส่วนตัว</Link>
        </nav>
      </div>
    </footer>
  );
}
