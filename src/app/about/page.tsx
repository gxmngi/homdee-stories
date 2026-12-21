import Link from "@/components/ui/NavigationLink";
import { Container } from "@/components/ui/Container";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { LineOaLink } from "@/components/ui/LineOaLink";
import { FadeIn } from "@/components/motion/FadeIn";
import { EDITORIAL_PHOTOS } from "@/lib/media";
import { buildPageMetadata } from "@/lib/seo";
import { WORKSHOP_ENABLED } from "@/lib/features";

export const metadata = buildPageMetadata({
  title: "เกี่ยวกับเราและความโปร่งใส",
  description:
    "รู้จักหอมดี มีเรื่องเล่า แนวคิดการเขียนเรื่องกลิ่นธรรมชาติด้วยความจริงใจ และคำชี้แจงบทบาทผู้จัดทำอย่างตรงไปตรงมา",
  path: "/about",
});

const EDITORIAL_PRINCIPLES = [
  {
    title: "เริ่มจากความเข้าใจก่อนเสมอ",
    detail:
      "เราตั้งใจเขียนเรื่องที่มาของกลิ่น วิธีอยู่กับกลิ่น และข้อควรระวังให้ครบถ้วน เพื่อให้อ่านแล้วนำไปปรับใช้ในบ้านได้จริงโดยไม่เร่งรัดการตัดสินใจใดๆ",
  },
  {
    title: "พูดเฉพาะเรื่องกลิ่นและบรรยากาศบ้าน",
    detail:
      "เนื้อหาทุกชิ้นบอกเล่าประสบการณ์ในชีวิตประจำวัน การจัดมุมพักผ่อน และความรับรู้เรื่องกลิ่น ไม่ใช่คำแนะนำทางการแพทย์หรือการรักษาโรค",
  },
  {
    title: "ออกแบบให้ทุกช่วงวัยอ่านสบายตา",
    detail:
      "เลือกตัวอักษรไทยมีหัว เว้นระยะบรรทัดให้โปร่ง และใช้สีกระดาษโทนอุ่น เพื่อให้ทั้งคนรุ่นใหม่และผู้ใหญ่เปิดอ่านต่อเนื่องได้โดยไม่ล้าตา",
  },
  {
    title: "ตรงไปตรงมาและเคารพพื้นที่ผู้อ่าน",
    detail: "ไม่มีหน้าต่างเด้งรบกวน ไม่มีข้อความกระตุ้นให้รีบซื้อ และระบุบทบาทของผู้จัดทำไว้อย่างชัดเจนในทุกหน้า",
  },
] as const;

export default function AboutPage() {
  return (
    <Container className="journal-about py-8 sm:py-16 space-y-20">
      {/* Editorial Opening */}
      <div className="grid items-center gap-7 lg:gap-12 lg:grid-cols-12">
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
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </FadeIn>
      </div>

      {/* Editorial Principles (Asymmetric Hairline Ledger) */}
      <section
        aria-labelledby="principles-heading"
        className="grid gap-10 border-t border-[var(--color-border-subtle)] pt-12 lg:grid-cols-12 lg:gap-12"
      >
        <FadeIn className="space-y-3 lg:col-span-4">
          <p className="editorial-meta">วิธีที่เราทำงาน</p>
          <h2 id="principles-heading" className="text-balance">
            หลักการเขียนของหอมดี
          </h2>
          <p className="text-[length:var(--font-size-sm)] text-[color:var(--color-text-secondary)]">
            สี่เรื่องเรียบง่ายที่เราถือปฏิบัติในทุกบทความและทุกหน้าของเว็บไซต์นี้
          </p>
        </FadeIn>

        <ul className="divide-y divide-[var(--color-border-subtle)] border-y border-[var(--color-border-subtle)] lg:col-span-8">
          {EDITORIAL_PRINCIPLES.map((item, idx) => (
            <li key={item.title} className="py-6 first:pt-5 last:pb-5">
              <FadeIn delay={idx * 0.08} className="space-y-2">
                <h3 className="font-serif text-xl font-normal text-[color:var(--ink)]">
                  {item.title}
                </h3>
                <p className="max-w-[58ch] text-[length:var(--font-size-sm)] text-[color:var(--color-text-secondary)]">
                  {item.detail}
                </p>
              </FadeIn>
            </li>
          ))}
        </ul>
      </section>

      {/* Transparent Independent Advisor Disclosure */}
      <FadeIn>
        <section
          id="disclosure"
          aria-labelledby="disclosure-heading"
          className="rounded-[var(--radius-photo)] border border-[var(--color-border-subtle)] bg-[var(--mist)]/55 p-7 sm:p-11 space-y-4"
        >
          <p className="editorial-meta text-[color:var(--sea)]">การเปิดเผยบทบาทอย่างโปร่งใส</p>
          <h2 id="disclosure-heading">บทบาทของผู้จัดทำเว็บไซต์</h2>
          <p className="max-w-[66ch] text-[color:var(--color-text-primary)]">
            เว็บไซต์นี้{" "}
            <strong>
              จัดทำโดยทีมหอมดี มีเรื่องเล่า ผู้แนะนำผลิตภัณฑ์ doTERRA อย่างอิสระ ไม่ใช่เว็บไซต์ทางการของบริษัท
            </strong>{" "}
            เราแบ่งปันความรู้เรื่องกลิ่นและการจัดบรรยากาศบ้าน หน้าเว็บไซต์สาธารณะไม่มีการจำหน่ายสินค้าออนไลน์
            ไม่มีราคาสินค้า และไม่มีข้อบังคับให้ผู้อ่านหรือผู้เข้าร่วมเวิร์กช็อปต้องซื้อสินค้าใดๆ
          </p>
        </section>
      </FadeIn>

      {/* Talk to Us */}
      <FadeIn>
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
              showIcon
              fallbackContentId="ABOUT-LINE"
              prefillMessage="สวัสดีครับ/ค่ะ ติดต่อจากหน้าเกี่ยวกับเรา เว็บไซต์หอมดี มีเรื่องเล่า"
              className="btn btn-primary"
            >
              คุยกับเราทาง LINE OA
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
      </FadeIn>
    </Container>
  );
}
