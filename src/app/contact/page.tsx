import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/sections/ContactForm";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "เขียนถึงทีมหอมดี",
  description: "ส่งข้อความถึงทีมหอมดี มีเรื่องเล่า ระบบจะส่งอีเมลก็ต่อเมื่อส่งสำเร็จจริง",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <Container narrow className="space-y-8 py-12 sm:py-16">
      <header className="space-y-4">
        <h1>เขียนถึงทีมหอมดี</h1>
        <p className="max-w-[40rem] text-[var(--color-text-secondary)]">
          ใช้แบบฟอร์มนี้เมื่อมีคำถามเรื่องบทความ หรือต้องการใช้สิทธิเกี่ยวกับข้อมูลส่วนบุคคล
          หน้านี้จะขึ้นว่าส่งแล้วก็ต่อเมื่ออีเมลถึงทีมจริง
        </p>
      </header>
      <ContactForm />
    </Container>
  );
}
