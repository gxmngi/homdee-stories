import fs from "node:fs";
import path from "node:path";
import { Container } from "@/components/ui/Container";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { FadeIn } from "@/components/motion/FadeIn";
import {
  WorkshopRegistrationForm,
  type WorkshopSession,
} from "@/components/sections/WorkshopRegistrationForm";
import { EDITORIAL_PHOTOS } from "@/lib/media";
import { buildPageMetadata } from "@/lib/seo";
import { WORKSHOP_ENABLED } from "@/lib/features";
import { notFound } from "next/navigation";

interface WorkshopScheduleData {
  programName: string;
  programSubtitle: string;
  durationMinutes: number;
  capacityPerSession: number;
  feeThb: number;
  feeNote: string;
  description: string;
  agenda: Array<{ time: string; title: string; detail: string }>;
  takeaways: Array<{ title: string; detail: string }>;
  safetyStandards: string[];
  sessions: WorkshopSession[];
}

function getWorkshopSchedule(): WorkshopScheduleData {
  const filePath = path.join(process.cwd(), "content", "workshops", "schedule.json");
  const raw = fs.readFileSync(filePath, "utf8");
  return JSON.parse(raw) as WorkshopScheduleData;
}

export const metadata = buildPageMetadata({
  title: "Workshop · Discover Your Scent",
  description:
    "เวิร์กช็อป Discover Your Scent — กลิ่นแบบไหนที่เป็นคุณ? กิจกรรม 120 นาที รับจำกัด 20 คน/รอบ ได้ความรู้และ Scent Passport กลับบ้าน ไม่มีข้อบังคับซื้อสินค้า",
  path: "/workshop",
});

export default function WorkshopPage() {
  if (!WORKSHOP_ENABLED) notFound();
  const data = getWorkshopSchedule();

  return (
    <Container className="py-12 sm:py-16 space-y-20">
      {/* Editorial Event Cover */}
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <FadeIn className="space-y-6 lg:col-span-6">
          <p className="editorial-meta">กิจกรรมเรียนรู้กลิ่น · กิจกรรมประจำเดือน</p>
          <h1>
            {data.programName} — {data.programSubtitle}
          </h1>
          <p className="text-[color:var(--color-text-secondary)]">{data.description}</p>

          <dl className="divide-y divide-[var(--color-border-subtle)] border-y border-[var(--color-border-subtle)]">
            <div className="flex justify-between gap-4 py-3 text-[length:var(--font-size-sm)]">
              <dt className="text-[color:var(--color-text-secondary)]">ระยะเวลา</dt>
              <dd className="font-medium">{data.durationMinutes} นาที</dd>
            </div>
            <div className="flex justify-between gap-4 py-3 text-[length:var(--font-size-sm)]">
              <dt className="text-[color:var(--color-text-secondary)]">จำนวนรับต่อรอบ</dt>
              <dd className="font-medium">จำกัด {data.capacityPerSession} ท่าน</dd>
            </div>
            <div className="flex justify-between gap-4 py-3 text-[length:var(--font-size-sm)]">
              <dt className="text-[color:var(--color-text-secondary)]">ค่าเข้าร่วมกิจกรรม</dt>
              <dd className="font-medium">{data.feeThb} บาท</dd>
            </div>
          </dl>

          <p className="text-[length:var(--font-size-sm)] text-[color:var(--color-text-secondary)]">
            {data.feeNote}
          </p>
        </FadeIn>

        <FadeIn delay={0.1} className="lg:col-span-6">
          <EditorialImage
            photo={EDITORIAL_PHOTOS.workshopTable}
            aspect="4/3"
            priority
            showCaption
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </FadeIn>
      </div>

      {/* 120-Minute Print Timetable */}
      <section aria-labelledby="agenda-heading" className="space-y-8">
        <div className="border-b border-[var(--color-border-subtle)] pb-4 space-y-1">
          <p className="editorial-meta">ลำดับกิจกรรม</p>
          <h2 id="agenda-heading">กำหนดการ 120 นาที</h2>
        </div>

        <ol className="divide-y divide-[var(--color-border-subtle)] border-b border-[var(--color-border-subtle)]">
          {data.agenda.map((step) => (
            <li key={step.time} className="grid gap-3 py-6 sm:grid-cols-12">
              <p className="editorial-meta font-mono sm:col-span-3">{step.time}</p>
              <div className="space-y-1.5 sm:col-span-9">
                <h3 className="font-serif text-xl font-normal">{step.title}</h3>
                <p className="text-[length:var(--font-size-sm)] text-[color:var(--color-text-secondary)]">
                  {step.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Takeaways & Safety Standards (2-Column Editorial Spread) */}
      <div className="grid gap-12 border-y border-[var(--color-border-subtle)] py-14 lg:grid-cols-2 lg:divide-x lg:divide-[var(--color-border-subtle)]">
        <section aria-labelledby="takeaways-heading" className="space-y-6 lg:pr-10">
          <p className="editorial-meta">สิ่งที่ได้รับกลับบ้าน</p>
          <h2 id="takeaways-heading">สิ่งที่จะได้รับกลับบ้าน</h2>
          <ul className="divide-y divide-[var(--color-border-subtle)]">
            {data.takeaways.map((item, idx) => (
              <li key={item.title} className="py-4 first:pt-0 space-y-1">
                <p className="font-medium text-[color:var(--color-text-primary)]">
                  0{idx + 1} · {item.title}
                </p>
                <p className="text-[length:var(--font-size-sm)] text-[color:var(--color-text-secondary)]">
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="safety-heading" className="space-y-6 lg:pl-12">
          <p className="editorial-meta text-[color:var(--color-clay-text)]">
            ความปลอดภัยและทางเลือก
          </p>
          <h2 id="safety-heading">มาตรฐานความปลอดภัยและทางเลือก</h2>
          <ul className="space-y-4 text-[length:var(--font-size-sm)] text-[color:var(--color-text-primary)]">
            {data.safetyStandards.map((rule) => (
              <li key={rule} className="border-l border-[var(--color-clay)] pl-4 leading-relaxed">
                {rule}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Upcoming Sessions */}
      <section aria-labelledby="sessions-heading" className="space-y-6">
        <h2 id="sessions-heading">ตารางรอบกิจกรรมที่เปิดรับ</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {data.sessions.map((session) => (
            <div
              key={session.id}
              className="border-t border-[var(--color-border-strong)] pt-4 space-y-1.5"
            >
              <p className="editorial-meta">
                รอบ {session.id} · ว่าง {session.seatsRemaining}/{session.seatsTotal} ที่
              </p>
              <h3 className="font-serif text-xl font-normal">{session.dateLabel}</h3>
              <p className="text-[length:var(--font-size-sm)] text-[color:var(--color-text-secondary)]">
                {session.time}
              </p>
              <p className="text-[length:var(--font-size-sm)] text-[color:var(--color-text-muted)]">
                {session.location}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Registration Form */}
      <section id="register" aria-label="ฟอร์มลงทะเบียนเข้าร่วมเวิร์กช็อป" className="max-w-3xl">
        <WorkshopRegistrationForm sessions={data.sessions} />
      </section>
    </Container>
  );
}
