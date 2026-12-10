import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { EDITORIAL_PHOTOS } from "@/lib/media";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "เกี่ยวกับเรา",
  description:
    "แนวคิดของหอมดี มีเรื่องเล่า การเปิดเผยบทบาทผู้แนะนำ doTERRA และที่มาของภาพบนเว็บ",
  path: "/about",
});

const PROMISES = [
  {
    title: "ให้ความรู้ก่อน",
    detail: "ความเข้าใจเรื่องกลิ่น วิธีใช้ และข้อควรระวัง สำคัญกว่าการเร่งให้ตัดสินใจซื้อ",
  },
  {
    title: "ไม่กล่าวอ้างรักษาโรค",
    detail: "เนื้อหาพูดถึงกลิ่นและการจัดบรรยากาศในบ้าน ไม่ใช่คำแนะนำทางการแพทย์",
  },
  {
    title: "อ่านได้ทุกวัย",
    detail: "ตัวอักษรมีหัว พื้นกระดาษ และปุ่ม ก / ก+ / ก++ สำหรับผู้ที่ต้องการตัวใหญ่ขึ้น",
  },
  {
    title: "บอกตรงๆ ว่าใครทำ",
    detail: "ไม่มีป๊อปอัปเร่งซื้อ และเปิดเผยบทบาทของผู้จัดทำในทุกหน้า",
  },
] as const;

export default function AboutPage() {
  const photo = EDITORIAL_PHOTOS.about;

  return (
    <Container className="space-y-20 py-12 sm:py-16">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <h1>พื้นที่อ่านเรื่องกลิ่น โดยไม่เร่งให้ซื้อ</h1>
          <p className="text-[var(--color-text-secondary)]">
            หอมดี มีเรื่องเล่า รวบรวมความรู้พื้นฐานเรื่องกลิ่นจากพืช วิธีอยู่กับกลิ่นในบ้าน
            และข้อควรระวังที่ตรวจทานได้ เขียนโดยทีมหอมดี ยังไม่มีชื่อผู้เขียนรายคนบนเว็บ
          </p>
        </div>
        <div className="lg:col-span-6">
          <EditorialImage photo={photo} aspect="4/3" priority showCaption sizes="(max-width: 1024px) 100vw, 50vw" />
          <p className="mt-2 text-[0.875rem] text-[var(--color-text-muted)]">
            ภาพ: {photo.credit}
          </p>
        </div>
      </div>

      <section aria-labelledby="promises-heading" className="space-y-8">
        <h2 id="promises-heading">สิ่งที่ทีมยึดไว้</h2>
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {PROMISES.map((promise) => (
            <div key={promise.title} className="space-y-2 border-t border-[var(--color-border-subtle)] pt-5">
              <h3 className="font-serif text-xl font-normal">{promise.title}</h3>
              <p className="text-[1rem] leading-[1.75] text-[var(--color-text-secondary)]">{promise.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="disclosure-heading"
        className="space-y-4 border border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] p-7 sm:p-12"
      >
        <h2 id="disclosure-heading">บทบาทของผู้จัดทำ</h2>
        <p className="max-w-[66ch]">
          เว็บไซต์นี้จัดทำโดยทีมหอมดี มีเรื่องเล่า ผู้แนะนำผลิตภัณฑ์ doTERRA อย่างอิสระ
          ไม่ใช่เว็บไซต์ทางการของบริษัท หน้าสาธารณะไม่ขายสินค้า ไม่แสดงราคา
          และไม่มีข้อบังคับให้ผู้อ่านต้องซื้ออะไร
        </p>
      </section>

      <section aria-labelledby="pictures-heading" className="space-y-4 border-t border-[var(--color-border-subtle)] pt-12">
        <h2 id="pictures-heading">ที่มาของภาพ</h2>
        <p className="max-w-[66ch] text-[var(--color-text-secondary)]">
          ภาพบนเว็บตอนนี้เป็นภาพจาก Pexels ที่ใช้เชิงพาณิชย์ได้ ถ่ายโดยช่างภาพที่ระบุเครดิตใต้ภาพและใน{" "}
          <span className="text-[var(--color-text-primary)]">docs/IMAGE_CREDITS.md</span>{" "}
          ยังไม่ใช่ภาพที่ทีมหอมดีถ่ายเอง คลิปฮีโร่ชุดใหม่จะมาแทนที่ได้จากจุดที่เตรียมไว้
          โดยไม่ต้องรื้อหน้า
        </p>
      </section>

      <section id="contact" aria-labelledby="contact-heading" className="space-y-5 border-t border-[var(--color-border-subtle)] pt-12">
        <h2 id="contact-heading">เขียนถึงทีม</h2>
        <p className="max-w-[58ch] text-[var(--color-text-secondary)]">
          มีคำถามเรื่องบทความ หรืออยากใช้สิทธิเกี่ยวกับข้อมูลส่วนบุคคล ส่งผ่านแบบฟอร์ม
          หน้าจะบอกว่าส่งแล้วก็ต่อเมื่ออีเมลถึงทีมจริง
        </p>
        <Link href="/contact" className="editorial-button">
          ไปที่แบบฟอร์ม
        </Link>
      </section>
    </Container>
  );
}
