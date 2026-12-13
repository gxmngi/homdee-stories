"use client";

import { useState, type FormEvent } from "react";
import Link from "@/components/ui/NavigationLink";
import { Button } from "@/components/ui/Button";
import { LineOaLink } from "@/components/ui/LineOaLink";
import { readStoredAttribution } from "@/lib/attribution";

export interface WorkshopSession {
  id: string;
  title: string;
  date: string;
  dateLabel: string;
  time: string;
  location: string;
  seatsTotal: number;
  seatsRemaining: number;
  status: string;
  contentId: string;
}

interface WorkshopRegistrationFormProps {
  sessions: readonly WorkshopSession[];
}

export function WorkshopRegistrationForm({ sessions }: WorkshopRegistrationFormProps) {
  const [sessionId, setSessionId] = useState(sessions[0]?.id ?? "WS01");
  const [fullName, setFullName] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [photoOptOut, setPhotoOptOut] = useState(false);

  // Unchecked by default per Thailand PDPA rules
  const [consentRequired, setConsentRequired] = useState(false);
  const [consentMarketing, setConsentMarketing] = useState(false);

  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    if (!fullName.trim() || !contact.trim()) {
      setErrorMessage("กรุณากรอกชื่อและช่องทางติดต่อ (เบอร์โทรหรือ LINE ID) ครับ");
      return;
    }

    if (!consentRequired) {
      setErrorMessage(
        "กรุณาติ๊กยืนยันความยินยอมตามนโยบายความเป็นส่วนตัว (PDPA) และเงื่อนไขกิจกรรมก่อนส่งข้อมูลครับ"
      );
      return;
    }

    const attribution = readStoredAttribution();
    try {
      const res = await fetch("/api/workshop-register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          contact,
          email: email || undefined,
          sessionId,
          note: note || undefined,
          photoOptOut,
          consentRequired,
          consentMarketing,
          attribution: {
            utm_source: attribution.utm_source,
            utm_medium: attribution.utm_medium,
            utm_campaign: attribution.utm_campaign,
            content_id: attribution.contentId ?? sessionId,
          },
        }),
      });
      const data = (await res.json()) as { ok?: boolean; referenceCode?: string; error?: string };
      if (!res.ok || !data.ok) {
        setErrorMessage(data.error ?? "ไม่สามารถส่งข้อมูลได้ในขณะนี้ กรุณาลองใหม่ครับ");
        return;
      }
      setSubmittedRef(data.referenceCode ?? `HD-${sessionId}`);
    } catch {
      setErrorMessage("เกิดข้อผิดพลาดในการเชื่อมต่อ กรุณาลองใหม่หรือทักทาง LINE OA");
    }
  };

  if (submittedRef) {
    return (
      <section
        aria-live="polite"
        className="border border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] p-7 sm:p-10 space-y-5"
      >
        <p className="editorial-meta text-[color:var(--color-olive)]">ได้รับข้อมูลเรียบร้อยแล้ว</p>
        <h3 className="font-serif text-2xl font-normal">
          ขอบคุณที่ลงทะเบียนร่วมกิจกรรม Discover Your Scent
        </h3>
        <p className="text-[length:var(--font-size-sm)] text-[color:var(--color-text-secondary)]">
          รหัสอ้างอิงของคุณคือ{" "}
          <strong className="font-mono text-[color:var(--color-text-primary)]">
            {submittedRef}
          </strong>{" "}
          (รอบ {sessionId}) ทีมหอมดีจะติดต่อกลับเพื่อยืนยันที่นั่งและส่งแผนที่ให้ภายใน 24 ชั่วโมงครับ
        </p>
        <div className="flex flex-wrap items-center gap-6 pt-2">
          <LineOaLink
            fallbackContentId={sessionId}
            prefillMessage={`สวัสดีครับ/ค่ะ ลงทะเบียน Workshop รอบ ${sessionId} แล้ว รหัสอ้างอิง ${submittedRef}`}
            className="editorial-link text-[length:var(--font-size-sm)] font-medium"
          >
            แจ้งยืนยันหรือสอบถามเพิ่มเติมทาง LINE OA →
          </LineOaLink>
          <button
            type="button"
            onClick={() => setSubmittedRef(null)}
            className="editorial-link text-[length:var(--font-size-sm)] text-[color:var(--color-text-secondary)]"
          >
            ลงทะเบียนเพิ่มอีกรายการ
          </button>
        </div>
      </section>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] p-6 sm:p-10 space-y-8"
      noValidate
    >
      <div className="space-y-2 border-b border-[var(--color-border-subtle)] pb-5">
        <p className="editorial-meta">แบบลงทะเบียน · ลงทะเบียนเข้าร่วมกิจกรรม</p>
        <h2 className="font-serif text-2xl font-normal">แสดงความสนใจและสำรองที่นั่ง</h2>
        <p className="text-[length:var(--font-size-sm)] text-[color:var(--color-text-secondary)]">
          กรอกข้อมูลเบื้องต้นเพื่อให้ทีมงานยืนยันที่นั่ง (ยังไม่เรียกเก็บเงินในขั้นตอนนี้)
        </p>
      </div>

      <div className="space-y-6">
        <div>
          <label htmlFor="ws-session" className="editorial-meta mb-2 block">
            เลือกรอบกิจกรรมที่สะดวก *
          </label>
          <select
            id="ws-session"
            value={sessionId}
            onChange={(e) => setSessionId(e.target.value)}
            className="min-h-12 w-full border-b border-[var(--color-border-strong)] bg-transparent py-2.5 text-base text-[color:var(--color-text-primary)] focus:outline-none"
          >
            {sessions.map((session) => (
              <option key={session.id} value={session.id}>
                {session.dateLabel} · {session.time} ({session.id} — ว่าง {session.seatsRemaining} ที่)
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="ws-name" className="editorial-meta mb-2 block">
              ชื่อ–นามสกุล หรือชื่อเล่น *
            </label>
            <input
              id="ws-name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="เช่น คุณสมใจ ใจดี"
              className="min-h-12 w-full border-b border-[var(--color-border-strong)] bg-transparent py-2.5 text-base text-[color:var(--color-text-primary)] placeholder:text-[color:var(--color-text-muted)] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="ws-contact" className="editorial-meta mb-2 block">
              เบอร์โทรศัพท์ หรือ LINE ID *
            </label>
            <input
              id="ws-contact"
              type="text"
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="เช่น 08x-xxx-xxxx หรือ @lineid"
              className="min-h-12 w-full border-b border-[var(--color-border-strong)] bg-transparent py-2.5 text-base text-[color:var(--color-text-primary)] placeholder:text-[color:var(--color-text-muted)] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="ws-email" className="editorial-meta mb-2 block">
              อีเมล (ไม่บังคับ — สำหรับส่งคู่มือ PDF)
            </label>
            <input
              id="ws-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="min-h-12 w-full border-b border-[var(--color-border-subtle)] bg-transparent py-2.5 text-base text-[color:var(--color-text-primary)] placeholder:text-[color:var(--color-text-muted)] focus:border-[var(--color-border-strong)] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="ws-note" className="editorial-meta mb-2 block">
              ความไวต่อกลิ่นที่อยากแจ้งล่วงหน้า (ไม่บังคับ)
            </label>
            <input
              id="ws-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="เช่น แพ้กลิ่นดอกไม้บางชนิด หรือพาผู้สูงอายุมาด้วย"
              className="min-h-12 w-full border-b border-[var(--color-border-subtle)] bg-transparent py-2.5 text-base text-[color:var(--color-text-primary)] placeholder:text-[color:var(--color-text-muted)] focus:border-[var(--color-border-strong)] focus:outline-none"
            />
          </div>
        </div>

        {/* Optional Photo Opt-Out */}
        <label className="flex min-h-12 cursor-pointer items-start gap-3.5 border-t border-[var(--color-border-subtle)] pt-5">
          <input
            type="checkbox"
            checked={photoOptOut}
            onChange={(e) => setPhotoOptOut(e.target.checked)}
            className="mt-1 h-5 w-5 shrink-0 accent-[var(--color-olive)]"
          />
          <span className="text-[length:var(--font-size-sm)] text-[color:var(--color-text-primary)]">
            ไม่ประสงค์ปรากฏตัวในภาพถ่ายบรรยากาศกิจกรรม
          </span>
        </label>

        {/* Unbundled PDPA Consent Checkboxes (Never pre-checked) */}
        <fieldset className="space-y-4 border-t border-[var(--color-border-subtle)] pt-6">
          <legend className="editorial-meta mb-2 text-[color:var(--color-text-primary)]">
            ความยินยอมด้านข้อมูลส่วนบุคคล (PDPA)
          </legend>

          <label className="flex min-h-12 cursor-pointer items-start gap-3.5 bg-[var(--color-surface-warm)] p-4">
            <input
              type="checkbox"
              required
              checked={consentRequired}
              onChange={(e) => setConsentRequired(e.target.checked)}
              className="mt-1 h-5 w-5 shrink-0 accent-[var(--color-olive)]"
            />
            <span className="text-[length:var(--font-size-sm)] text-[color:var(--color-text-primary)]">
              <strong>[จำเป็น]</strong> ข้าพเจ้ายอมรับ{" "}
              <Link
                href="/privacy"
                className="underline decoration-1 underline-offset-4 hover:text-[color:var(--color-olive)]"
              >
                นโยบายความเป็นส่วนตัว (PDPA)
              </Link>
              , เงื่อนไขการยกเลิก/คืนเงิน และรับทราบว่าผู้จัดคือทีมหอมดี มีเรื่องเล่า ผู้แนะนำผลิตภัณฑ์ doTERRA อย่างอิสระ
            </span>
          </label>

          <label className="flex min-h-12 cursor-pointer items-start gap-3.5 border border-[var(--color-border-subtle)] p-4">
            <input
              type="checkbox"
              checked={consentMarketing}
              onChange={(e) => setConsentMarketing(e.target.checked)}
              className="mt-1 h-5 w-5 shrink-0 accent-[var(--color-olive)]"
            />
            <span className="text-[length:var(--font-size-sm)] text-[color:var(--color-text-secondary)]">
              <strong className="text-[color:var(--color-text-primary)]">[ไม่บังคับ]</strong>{" "}
              ยินยอมรับข่าวสารบทความและตารางกิจกรรมในอนาคต (สามารถยกเลิกได้ทุกเมื่อ)
            </span>
          </label>
        </fieldset>
      </div>

      {errorMessage && (
        <p
          role="alert"
          className="border-l-2 border-[var(--color-clay)] bg-[var(--color-surface-warm)] px-4 py-3 text-[length:var(--font-size-sm)] text-[color:var(--color-clay-text)]"
        >
          {errorMessage}
        </p>
      )}

      <div>
        <Button type="submit" variant="primary" className="tactile-press w-full sm:w-auto">
          ส่งข้อมูลสำรองที่นั่ง Workshop →
        </Button>
      </div>
    </form>
  );
}
