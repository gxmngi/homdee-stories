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
    <Container className="survey max-w-[1480px] pt-4 pb-20 sm:pt-8">
      <header className="mb-6 sm:mb-10">
        <h1>แบบสำรวจโทนกลิ่น</h1>
        <p>เลือกบรรยากาศที่คุณชอบ 5 ข้อ รับ Scent Passport ของคุณ</p>
      </header>
      <ScentQuizFlow />
    </Container>
  );
}
