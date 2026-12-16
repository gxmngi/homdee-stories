import { Container } from "@/components/ui/Container";
import { LineOaLink } from "@/components/ui/LineOaLink";
import { buildPageMetadata } from "@/lib/seo";
import { WORKSHOP_ENABLED } from "@/lib/features";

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
        <p className="editorial-meta">นโยบายข้อมูลส่วนบุคคล · ฉบับที่ 1.0</p>
        <h1 className="text-balance">นโยบายความเป็นส่วนตัว</h1>
        <p className="text-[color:var(--color-text-secondary)]">
          ทีมหอมดี มีเรื่องเล่า (Homdee Stories) เคารพความเป็นส่วนตัวของผู้อ่านทุกท่าน
          และจัดทำนโยบายฉบับนี้ด้วยภาษาที่เข้าใจง่ายตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)
        </p>
      </header>

      <div className="max-w-[65ch] space-y-10">
        <section className="space-y-3">
          <h2>1. ข้อมูลส่วนบุคคลที่เราเก็บรวบรวม</h2>
          <p>
            อ่านบทความหรือทำแบบสำรวจโทนกลิ่นได้โดย
            <strong>
              ไม่ต้องกรอก<span className="whitespace-nowrap">ข้อมูลส่วนตัว</span>
            </strong>{" "}
            {!WORKSHOP_ENABLED && "ขณะนี้เราพักการลงทะเบียนเวิร์กช็อป จึงไม่ได้เก็บข้อมูลผ่านแบบฟอร์มนี้ "}
            เมื่อเปิดรับลงทะเบียน เราจะเก็บข้อมูลที่ท่านให้ไว้ในแบบฟอร์มดังนี้
          </p>
          <ul className="list-disc space-y-2 pl-6 text-[color:var(--color-text-secondary)]">
            <li>ชื่อ–นามสกุล หรือชื่อเล่นสำหรับติดต่อ</li>
            <li>เบอร์โทรศัพท์ หรือ LINE ID และอีเมล (กรณีท่านระบุเพื่อรับเอกสารคู่มือ)</li>
            <li>รอบกิจกรรมที่เลือก และข้อมูลข้อควรระวังเรื่องความไวต่อกลิ่นหรือการไม่ประสงค์ปรากฏในภาพถ่าย</li>
            <li>บันทึกเวลาและสถานะความยินยอมตามกฎหมาย PDPA</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2>2. วัตถุประสงค์และการแยกความยินยอม (Unbundled Consent)</h2>
          <p>เราแยกความยินยอมออกเป็น 2 ส่วนอย่างชัดเจนและไม่ติ๊กเลือกล่วงหน้า:</p>
          <ul className="list-disc space-y-2 pl-6 text-[color:var(--color-text-secondary)]">
            <li>
              <strong className="text-[color:var(--color-text-primary)]">
                เพื่อการประสานงานกิจกรรม (จำเป็น):
              </strong>{" "}
              ใช้ยืนยันที่นั่ง แจ้งรายละเอียดสถานที่ และจัดเตรียมอุปกรณ์ในรอบ Workshop ที่ท่านสมัครเท่านั้น
            </li>
            <li>
              <strong className="text-[color:var(--color-text-primary)]">
                เพื่อรับข่าวสารบทความและรอบกิจกรรมใหม่ (ไม่บังคับ):
              </strong>{" "}
              ส่งข่าวสารเฉพาะกรณีที่ท่านเลือกติ๊กยินยอมเพิ่มเติมเท่านั้น และยกเลิกได้ทุกเมื่อ
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2>3. ข้อมูลที่เก็บไว้ในเบราว์เซอร์</h2>
          <p className="text-[color:var(--color-text-secondary)]">
            เว็บไซต์ใช้ <code>localStorage</code> เพื่อจำตัวเลือกที่ท่านโหวต และรหัสบทความที่เลือก “เก็บไว้อ่าน”
            ในเบราว์เซอร์นี้ โดยไม่ส่งผลโหวตหรือรายการที่บันทึกให้ทีมงาน กด “บันทึกแล้ว” เพื่อนำเรื่องนั้นออก
            หรือล้างข้อมูลไซต์ในเบราว์เซอร์เพื่อลบข้อมูลทั้งหมดที่เก็บไว้บนเครื่อง
          </p>
          <p className="text-[color:var(--color-text-secondary)]">
            <code>sessionStorage</code> ใช้เก็บค่า UTM / Content ID หน้าที่เข้าชมครั้งแรก และเวลาบันทึกในช่วง
            session ลิงก์ LINE OA ใช้ที่อยู่คงที่และไม่ได้แนบค่า UTM / Content ID จากเว็บไซต์นี้ เมื่อส่งแบบลงทะเบียน
            Workshop ระบบจะแนบค่า UTM / Content ID ที่เกี่ยวข้องไปกับข้อมูลที่ท่านกรอก
            ค่ารหัสอ้างอิงไม่มีชื่อหรือช่องทางติดต่อในตัว เว็บไซต์ไม่ติดตั้งคุกกี้โฆษณาติดตามข้ามเว็บไซต์
          </p>
        </section>

        <section className="space-y-3">
          <h2>4. ระยะเวลาการจัดเก็บข้อมูล</h2>
          <p className="text-[color:var(--color-text-secondary)]">
            ข้อมูลการลงทะเบียน Workshop จะถูกจัดเก็บเท่าที่จำเป็นเป็นระยะเวลาไม่เกิน 12 เดือนหลังจบกิจกรรม
            หรือจนกว่าท่านจะแจ้งขอถอนความยินยอม/ขอลบข้อมูล
          </p>
        </section>

        <section className="space-y-3">
          <h2>5. สิทธิของเจ้าของข้อมูลส่วนบุคคล</h2>
          <ul className="list-disc space-y-2 pl-6 text-[color:var(--color-text-secondary)]">
            <li>สิทธิขอเข้าถึงและขอรับสำเนาข้อมูลส่วนบุคคลของท่าน</li>
            <li>สิทธิขอแก้ไขข้อมูลให้ถูกต้องและเป็นปัจจุบัน</li>
            <li>สิทธิขอถอนความยินยอมในการรับข่าวสารได้ทุกเมื่อ</li>
            <li>สิทธิขอให้ลบหรือทำลายข้อมูลส่วนบุคคลของท่านออกจากระบบของเรา</li>
          </ul>
        </section>

        <section className="border border-[var(--color-border-subtle)] bg-[var(--color-surface-warm)] p-6 space-y-3">
          <h2 className="text-xl">6. ช่องทางติดต่อขอใช้สิทธิ / ถอนความยินยอม</h2>
          <p className="text-[length:var(--font-size-sm)] text-[color:var(--color-text-secondary)]">
            หากท่านต้องการสอบถาม แก้ไข ถอนความยินยอม หรือขอลบข้อมูลส่วนบุคคล สามารถแจ้งทีมหอมดี
            มีเรื่องเล่าได้โดยตรงทาง LINE OA เราจะดำเนินการภายใน 7 วันทำการครับ
          </p>
          <LineOaLink
            showIcon
            fallbackContentId="PRIVACY-PDPA"
            prefillMessage="สวัสดีครับ/ค่ะ ต้องการติดต่อเรื่องสิทธิข้อมูลส่วนบุคคล (PDPA)"
            className="editorial-link text-[length:var(--font-size-sm)] font-medium"
          >
            ติดต่อทีมงานเรื่อง PDPA ทาง LINE OA
          </LineOaLink>
        </section>
      </div>
    </Container>
  );
}
