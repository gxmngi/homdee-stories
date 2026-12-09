import Link from "next/link";
import Image from "next/image";
import { LineOaLink } from "@/components/ui/LineOaLink";
import { EDITORIAL_PHOTOS } from "@/lib/media";
import {
  CurtainReveal,
  HairlineRuleDraw,
  MaskedTextReveal,
  ParallaxFrame,
} from "@/components/motion/EditorialMotionPrimitives";

const WORKSHOP_SPECS = [
  { label: "ระยะเวลา", value: "120 นาที (กิจกรรมกลุ่มเล็ก)" },
  { label: "จำนวนรับ", value: "จำกัด 20 ที่นั่งต่อรอบ" },
  { label: "ค่าเข้าร่วมกิจกรรม", value: "490 บาท (รวมอุปกรณ์และ Scent Passport กลับบ้าน)" },
  {
    label: "รูปแบบกิจกรรม",
    value: "เรียนรู้และทดลองดมกลิ่นจริงอย่างเป็นระบบ ไม่มีการบังคับซื้อสินค้า",
  },
] as const;

const MOOD_ENTRY_LINKS = [
  { label: "โปร่งสว่างยามเช้า", href: "/quiz?mood=fresh" },
  { label: "นุ่มนวลพักใจ", href: "/quiz?mood=floral" },
  { label: "สงบนิ่งในมุมอ่านหนังสือ", href: "/quiz?mood=woody" },
  { label: "สะอาดสดชื่นระหว่างวัน", href: "/quiz?mood=herbal" },
] as const;

export function EditorialFeaturePairSection() {
  return (
    <>
      {/* 1. Workshop — Continuous #FCFBF8 Ivory Paper Spread */}
      <section
        id="workshop-feature"
        aria-labelledby="signature-gathering-heading"
        className="bg-[#FCFBF8] pb-22 sm:pb-28"
      >
        <div className="mx-auto max-w-[1260px] px-6 md:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Link href="/workshop" className="group block">
                <CurtainReveal>
                  <ParallaxFrame intensity={16} className="aspect-[3/2] w-full bg-[#F2EFE9]">
                    <Image
                      src={EDITORIAL_PHOTOS.workshopTable.src}
                      alt={EDITORIAL_PHOTOS.workshopTable.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="editorial-film object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </ParallaxFrame>
                </CurtainReveal>
              </Link>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="space-y-3">
                <p className="font-serif text-[0.9375rem] italic text-[#6B655C]">
                  Seasonal Gathering
                </p>
                <h2
                  id="signature-gathering-heading"
                  className="font-serif text-[1.6875rem] font-normal leading-[1.38] text-[#191816] md:text-[1.9375rem]"
                >
                  <MaskedTextReveal>Discover Your Scent — กลิ่นแบบไหนที่เป็นคุณ</MaskedTextReveal>
                </h2>
                <p className="text-[1.125rem] font-normal leading-[1.85] text-[#4A4640]">
                  พื้นที่เรียนรู้และทดลองดมกลิ่นธรรมชาติผ่านกระดาษทดลองกลิ่นอย่างเป็นระบบ
                  เพื่อทำความเข้าใจโทนกลิ่นที่เข้ากับบ้านและจังหวะชีวิตของคุณอย่างแท้จริง
                </p>
              </div>

              <div>
                <HairlineRuleDraw />
                <dl className="divide-y divide-[#E5E0D6]">
                  {WORKSHOP_SPECS.map((spec) => (
                    <div
                      key={spec.label}
                      className="grid gap-1 py-3.5 text-[1rem] sm:grid-cols-12 sm:gap-4"
                    >
                      <dt className="text-[#5E5951] sm:col-span-4">{spec.label}</dt>
                      <dd className="text-[#191816] sm:col-span-8">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
                <HairlineRuleDraw delay={0.1} />
              </div>

              <div className="pt-1">
                <Link
                  href="/workshop"
                  style={{ ["--curtain-fill" as string]: "#191816" }}
                  className="btn-curtain inline-flex min-h-12 items-center justify-center border border-[#191816] px-7 py-3 text-[0.9375rem] text-[#191816] hover:text-[#FCFBF8]"
                >
                  ดูรายละเอียดและตารางรอบกิจกรรม
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Warm Linen Band #2 — Scent Passport Quiz + Mood Shortcuts + Beginner's Guide */}
      <section
        aria-labelledby="stationery-quiz-heading"
        className="border-t border-[#E5E0D6] bg-[#F2EFE9] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1260px] space-y-10 px-6 md:px-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <p className="font-serif text-[0.9375rem] italic text-[#6B655C]">Scent Passport</p>
              <h2
                id="stationery-quiz-heading"
                className="font-serif text-[1.6875rem] font-normal leading-[1.38] text-[#191816] md:text-[1.9375rem]"
              >
                <MaskedTextReveal>
                  ค้นหาโทนกลิ่นที่ใช่ และบันทึก Scent Passport ประจำตัว
                </MaskedTextReveal>
              </h2>
              <p className="max-w-[56ch] text-[1.125rem] font-normal leading-[1.85] text-[#4A4640]">
                คำถามสั้นๆ 5 ข้อเกี่ยวกับช่วงเวลาและบรรยากาศที่คุณสบายใจ
                เพื่อสรุปตระกูลกลิ่นหลักและแนวทางจัดมุมพักในบ้าน
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
              <Link
                href="/quiz"
                style={{ ["--curtain-fill" as string]: "#465645" }}
                className="btn-curtain inline-flex min-h-12 items-center justify-center border border-[#191816] bg-[#191816] px-8 py-3 text-[0.9375rem] text-[#FCFBF8] hover:border-[#465645]"
              >
                เริ่มสำรวจโทนกลิ่นของคุณ
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-3 border-t border-[#DED8CC] pt-6 sm:flex-row sm:items-center">
            <span className="text-[0.9375rem] text-[#5E5951]">หรือเริ่มจากบรรยากาศที่อยากได้:</span>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-[0.9375rem]">
              {MOOD_ENTRY_LINKS.map((mood) => (
                <Link
                  key={mood.label}
                  href={mood.href}
                  className="editorial-link tactile-press text-[#4A4640] hover:text-[#191816]"
                >
                  {mood.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Beginner's Guide Lead Magnet — Soft Value-First Bridge to LINE OA */}
          <div className="grid grid-cols-1 items-center gap-6 border-t border-[#DED8CC] pt-9 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-8">
              <p className="font-serif text-[0.9375rem] italic text-[#7E5438]">
                Beginner’s Guide · ฉบับแจกฟรี
              </p>
              <h3 className="font-serif text-[1.375rem] font-normal leading-[1.4] text-[#191816]">
                คู่มือเริ่มต้นรู้จักกลิ่นธรรมชาติ วิธีอ่านฉลาก และข้อควรระวังสำหรับมือใหม่
              </h3>
              <p className="text-[1.125rem] font-normal leading-[1.85] text-[#4A4640]">
                สรุป 4 ตระกูลกลิ่นและเช็กลิสต์ความปลอดภัยในบ้านในเล่มเดียว ขอรับฟรีได้ทันทีทาง LINE OA โดยไม่มีเงื่อนไขการซื้อสินค้า
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <LineOaLink
                fallbackContentId="HOME-BEGINNERS-GUIDE"
                prefillMessage="สวัสดีครับ/ค่ะ ขอรับคู่มือ Beginner's Guide เริ่มต้นรู้จักกลิ่นธรรมชาติจากหน้าเว็บหอมดีครับ"
                className="btn-curtain inline-flex min-h-12 items-center justify-center border border-[#191816] px-7 py-3 text-[0.9375rem] font-normal text-[#191816] hover:text-[#FCFBF8]"
              >
                ขอรับคู่มือฟรีทาง LINE OA →
              </LineOaLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
