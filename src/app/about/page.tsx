import { ArrowRight } from "lucide-react";
import Link from "@/components/ui/NavigationLink";
import { Container } from "@/components/ui/Container";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { LineOaLink } from "@/components/ui/LineOaLink";
import { FadeIn } from "@/components/motion/FadeIn";
import { EDITORIAL_PHOTOS } from "@/lib/media";
import { buildPageMetadata } from "@/lib/seo";
import { WORKSHOP_ENABLED } from "@/lib/features";

export const metadata = buildPageMetadata({
  title: "เกี่ยวกับเรา & ความโปร่งใส",
  description:
    "รู้จักแนวคิดแบรนด์ หอมดี มีเรื่องเล่า (Homdee Stories) หลักการทำงาน Education-First คำสัญญาแบรนด์ และการเปิดเผยบทบาทผู้แนะนำอิสระอย่างโปร่งใส",
  path: "/about",
});

const BRAND_PROMISES = [
  {
    index: "01",
    title: "ให้ความรู้ก่อนเสมอ",
    detail: "เราเชื่อว่าความเข้าใจที่ถูกต้องเกี่ยวกับกลิ่น วิธีใช้ และข้อควรระวัง สำคัญกว่าการเร่งตัดสินใจซื้อใดๆ",
  },
  {
    index: "02",
    title: "ไม่กล่าวอ้างรักษาโรค",
    detail:
      "เนื้อหาทุกชิ้นสื่อสารเฉพาะมิติของกลิ่น การจัดบรรยากาศ และประสบการณ์ในชีวิตประจำวัน ไม่ใช่คำแนะนำทางการแพทย์",
  },
  {
    index: "03",
    title: "อ่านง่ายและเป็นมิตรกับทุกช่วงวัย",
    detail:
      "ใช้ตัวอักษรไทยมีหัว เว้นระยะบรรทัดให้โปร่ง และเลือกพื้นสีกระดาษ เพื่อให้ตั้งแต่เด็กจนถึงผู้สูงอายุอ่านได้อย่างสบายตา",
  },
  {
    index: "04",
    title: "โปร่งใสและเคารพการตัดสินใจ",
    detail: "ไม่มีป๊อปอัปเด้งรบกวน ไม่มีข้อความเร่งซื้อ และเปิดเผยบทบาทของผู้จัดทำอย่างตรงไปตรงมาในทุกหน้า",
  },
] as const;

export default function AboutPage() {
  return (
    <Container className="py-12 sm:py-16 space-y-20">
      {/* Editorial Opening */}
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <FadeIn className="space-y-6 lg:col-span-6">
          <p className="editorial-meta">เกี่ยวกับหอมดี มีเรื่องเล่า</p>
          <h1 className="text-balance">จากกลิ่นที่คุ้นเคยในบ้าน</h1>
          <p className="text-[color:var(--color-text-secondary)]">
            ทำไมกลิ่นส้มถึงชัดที่สุดตอนปอกเปลือก แล้วกลิ่นแบบไหนที่ทุกคนในบ้านอยู่ด้วยกันได้สบายใจ
            คำถามเหล่านี้เป็นจุดเริ่มต้นของ<span className="whitespace-nowrap">หอมดี</span>{" "}
            เราเขียนเรื่องกลิ่นจากพืช วิธีจัดบ้าน และข้อควรรู้ก่อนใช้
            <span className="whitespace-nowrap">น้ำมันหอมระเหย</span>
          </p>
        </FadeIn>

        <FadeIn delay={0.1} className="lg:col-span-6">
          <EditorialImage
            photo={EDITORIAL_PHOTOS.article4}
            aspect="4/3"
            priority
            showCaption
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </FadeIn>
      </div>

      {/* Brand Promises (2-Column Print Grid) */}
      <section aria-labelledby="promises-heading" className="space-y-8">
        <div className="border-b border-[var(--color-border-subtle)] pb-4">
          <h2 id="promises-heading" className="text-balance">
            คำสัญญาของทีมหอมดี มีเรื่องเล่า
          </h2>
        </div>

        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {BRAND_PROMISES.map((promise) => (
            <div
              key={promise.index}
              className="border-t border-[var(--color-border-subtle)] pt-5 space-y-2"
            >
              <p className="editorial-meta">{promise.index}</p>
              <h3 className="font-serif text-xl font-normal">{promise.title}</h3>
              <p className="text-[length:var(--font-size-sm)] text-[color:var(--color-text-secondary)]">
                {promise.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Transparent Independent Advisor Disclosure */}
      <section
        id="disclosure"
        aria-labelledby="disclosure-heading"
        className="border border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] p-7 sm:p-12 space-y-4"
      >
        <p className="editorial-meta text-[color:var(--color-clay-text)]">
          การเปิดเผยบทบาทอย่างโปร่งใส
        </p>
        <h2 id="disclosure-heading">บทบาทของผู้จัดทำเว็บไซต์</h2>
        <p className="max-w-[66ch] text-[color:var(--color-text-primary)]">
          เว็บไซต์นี้{" "}
          <strong>
            จัดทำโดยทีมหอมดี มีเรื่องเล่า ผู้แนะนำผลิตภัณฑ์ doTERRA อย่างอิสระ ไม่ใช่เว็บไซต์ทางการของบริษัท
          </strong>{" "}
          เราแบ่งปันความรู้เรื่องกลิ่นและการจัดบรรยากาศบ้าน หน้าเว็บไซต์สาธารณะไม่มีการจำหน่ายสินค้าออนไลน์ ไม่มีราคาสินค้า
          และไม่มีข้อบังคับให้ผู้อ่านหรือผู้เข้าร่วมเวิร์กช็อปต้องซื้อสินค้าใดๆ
        </p>
      </section>

      {/* Talk to Us */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="border-t border-[var(--color-border-subtle)] pt-12 space-y-5"
      >
        <p className="editorial-meta">ติดต่อเรา</p>
        <h2 id="contact-heading">คุยกับทีมหอมดี มีเรื่องเล่า</h2>
        <p className="max-w-[58ch] text-[color:var(--color-text-secondary)]">
          หากมีคำถามเรื่องกลิ่นธรรมชาติ อยากเล่าถึงมุมพักในบ้าน หรือมีข้อเสนอแนะเกี่ยวกับบทความ ทักมาคุยกับเราทาง LINE
          ได้เลย
        </p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-2 pt-2">
          <LineOaLink
            fallbackContentId="ABOUT-LINE"
            prefillMessage="สวัสดีครับ/ค่ะ ติดต่อจากหน้าเกี่ยวกับเรา เว็บไซต์หอมดี มีเรื่องเล่า"
            className="btn btn-primary"
          >
            คุยกับเราทาง LINE OA <ArrowRight aria-hidden="true" />
          </LineOaLink>
          {WORKSHOP_ENABLED && (
            <Link
              href="/workshop"
              className="editorial-link text-[color:var(--color-text-secondary)]"
            >
              ดูรายละเอียดเวิร์กช็อป
            </Link>
          )}
        </div>
      </section>
    </Container>
  );
}
