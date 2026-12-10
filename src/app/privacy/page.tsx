import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "นโยบายความเป็นส่วนตัว (PDPA)",
  description:
    "นโยบายคุ้มครองข้อมูลส่วนบุคคล (PDPA) ของ หอมดี มีเรื่องเล่า อธิบายข้อมูลที่เก็บ วัตถุประสงค์ ระยะเวลา และสิทธิของเจ้าของข้อมูลอย่างชัดเจน",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <Container narrow className="py-12 sm:py-16 space-y-12">
      <header className="space-y-4 border-b border-[var(--color-border-subtle)] pb-8">
        <h1>นโยบายความเป็นส่วนตัว</h1>
        <p className="text-[var(--color-text-secondary)]">
          ทีมหอมดี มีเรื่องเล่า (Homdee Stories) เคารพความเป็นส่วนตัวของผู้อ่านทุกท่าน
          และจัดทำนโยบายฉบับนี้ด้วยภาษาที่เข้าใจง่ายตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)
        </p>
      </header>

      <div className="max-w-[65ch] space-y-10">
        <section className="space-y-3">
          <h2>1. ข้อมูลส่วนบุคคลที่เราเก็บรวบรวม</h2>
          <p>
            การเปิดอ่านบทความหรือทำแบบสำรวจโทนกลิ่นบนเว็บไซต์นี้ <strong>ไม่จำเป็นต้องกรอกข้อมูลส่วนตัว</strong>{" "}
            แบบสำรวจคำนวณบนเครื่องของท่านและไม่ถูกส่งออก เราเก็บข้อมูลส่วนบุคคลเมื่อท่านสมัครใจส่งแบบฟอร์มติดต่อ ได้แก่:
          </p>
          <ul className="list-disc space-y-2 pl-6 text-[var(--color-text-secondary)]">
            <li>ชื่อ</li>
            <li>อีเมลสำหรับตอบกลับ</li>
            <li>ข้อความที่ท่านเขียน</li>
            <li>บันทึกว่าท่านติ๊กยินยอมให้ใช้ข้อมูลนั้นเพื่อตอบกลับ</li>
          </ul>
          <p>
            ข้อมูลจากแบบฟอร์มถูกส่งเป็นอีเมลถึงทีมหอมดี ไม่ได้ถูกเก็บในฐานข้อมูลของเว็บไซต์นี้
            ขณะนี้ยังไม่เปิดรับสมัครเวิร์กช็อป จึงไม่มีการเก็บข้อมูลที่นั่ง
          </p>
        </section>

        <section className="space-y-3">
          <h2>2. วัตถุประสงค์</h2>
          <p>แบบฟอร์มติดต่อใช้ชื่อ อีเมล และข้อความเพื่อตอบกลับท่านเท่านั้น ไม่ได้สมัครรับข่าวสารแยกต่างหาก</p>
        </section>

        <section className="space-y-3">
          <h2>3. การจดจำขนาดตัวอักษรและรหัสอ้างอิงเบื้องต้น</h2>
          <p className="text-[var(--color-text-secondary)]">
            เว็บไซต์ใช้ <code>localStorage</code> เพื่อจดจำขนาดตัวอักษร (ก / ก+ / ก++) ที่ท่านเลือก และใช้{" "}
            <code>sessionStorage</code> เพื่อส่งต่อรหัสอ้างอิงบทความหรือแหล่งที่มา (UTM / Content ID)
            โดยไม่จัดเก็บข้อมูลระบุตัวตนและไม่ติดตั้งคุกกี้โฆษณาติดตามข้ามเว็บไซต์
          </p>
        </section>

        <section className="space-y-3">
          <h2>4. ระยะเวลาการจัดเก็บข้อมูล</h2>
          <p className="text-[var(--color-text-secondary)]">
            อีเมลที่ส่งถึงทีมจะอยู่ในกล่องจดหมายของผู้รับ ตามระยะที่ผู้รับเก็บไว้
            ท่านขอให้ลบสำเนาได้ผ่านแบบฟอร์มติดต่อ
          </p>
        </section>

        <section className="space-y-3">
          <h2>5. สิทธิของเจ้าของข้อมูลส่วนบุคคล</h2>
          <ul className="list-disc space-y-2 pl-6 text-[var(--color-text-secondary)]">
            <li>สิทธิขอเข้าถึงและขอรับสำเนาข้อมูลส่วนบุคคลของท่าน</li>
            <li>สิทธิขอแก้ไขข้อมูลให้ถูกต้องและเป็นปัจจุบัน</li>
            <li>สิทธิขอถอนความยินยอมในการรับข่าวสารได้ทุกเมื่อ</li>
            <li>สิทธิขอให้ลบหรือทำลายข้อมูลส่วนบุคคลของท่านออกจากระบบของเรา</li>
          </ul>
        </section>

        <section className="border border-[var(--color-border-subtle)] bg-[var(--color-surface-warm)] p-6 space-y-3">
          <h2 className="text-xl">6. ช่องทางติดต่อขอใช้สิทธิ / ถอนความยินยอม</h2>
          <p className="text-[1rem] leading-[1.75] text-[var(--color-text-secondary)]">
            หากต้องการเข้าถึง แก้ไข หรือขอลบข้อมูล ส่งคำขอผ่านแบบฟอร์มติดต่อ
            ทีมจะตอบภายใน 7 วันทำการเมื่อระบบอีเมลส่งถึง
          </p>
          <Link href="/contact" className="editorial-link text-[1rem]">
            เขียนถึงทีมหอมดี
          </Link>
        </section>
      </div>
    </Container>
  );
}
