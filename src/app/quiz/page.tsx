import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { ScentQuizFlow } from "@/components/sections/ScentQuizFlow";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "แบบสำรวจโทนกลิ่นที่ใช่ (Scent Quiz)",
  description:
    "ตอบคำถามสั้นๆ 5 ข้อ เพื่อค้นหาโทนกลิ่นธรรมชาติ (Fresh, Floral, Woody, Herbal) ที่เหมาะกับบรรยากาศบ้านของคุณ",
  path: "/quiz",
});

export default function QuizPage() {
  return (
    <Container narrow className="py-12 sm:py-16 space-y-10">
      <FadeIn className="text-center space-y-4">
        <p className="editorial-meta">Scent Personality Journal · ใช้เวลาประมาณ 2 นาที</p>
        <h1>แบบสำรวจโทนกลิ่นที่ใช่สำหรับคุณ</h1>
        <p className="mx-auto max-w-[54ch] text-[var(--color-text-secondary)]">
          ไม่มีคำตอบที่ถูกหรือผิด เพียงเลือกบรรยากาศที่คุณรู้สึกสบายใจที่สุด
          เพื่อรับบัตร Scent Passport ส่วนตัวพร้อมคำแนะนำการจัดบ้านและข้อควรระวังเบื้องต้น
        </p>
      </FadeIn>

      <ScentQuizFlow />
    </Container>
  );
}
