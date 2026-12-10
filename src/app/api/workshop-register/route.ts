import { NextResponse } from "next/server";
import { WORKSHOP_ENABLED } from "@/lib/features";

interface WorkshopRegistrationPayload {
  fullName: string;
  contact: string;
  email?: string;
  sessionId: string;
  note?: string;
  photoOptOut: boolean;
  consentRequired: boolean;
  consentMarketing: boolean;
  attribution?: {
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    content_id?: string;
  };
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export async function POST(request: Request) {
  if (!WORKSHOP_ENABLED) {
    return NextResponse.json({ ok: false, error: "ไม่พบหน้านี้" }, { status: 404 });
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "รูปแบบข้อมูลไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง" },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ ok: false, error: "ไม่พบข้อมูลการลงทะเบียน" }, { status: 400 });
  }

  const raw = body as Record<string, unknown>;

  if (!isNonEmptyString(raw.fullName) || raw.fullName.trim().length < 2) {
    return NextResponse.json(
      { ok: false, error: "กรุณากรอกชื่อ–นามสกุล หรือชื่อเล่นสำหรับติดต่อ" },
      { status: 400 }
    );
  }

  if (!isNonEmptyString(raw.contact) || raw.contact.trim().length < 4) {
    return NextResponse.json(
      { ok: false, error: "กรุณากรอกเบอร์โทรศัพท์หรือ LINE ID สำหรับยืนยันที่นั่ง" },
      { status: 400 }
    );
  }

  if (!isNonEmptyString(raw.sessionId)) {
    return NextResponse.json(
      { ok: false, error: "กรุณาเลือกรอบกิจกรรมที่ต้องการเข้าร่วม" },
      { status: 400 }
    );
  }

  if (raw.consentRequired !== true) {
    return NextResponse.json(
      {
        ok: false,
        error: "กรุณายืนยันความยินยอมตามนโยบายความเป็นส่วนตัว (PDPA) และเงื่อนไขกิจกรรมก่อนส่งข้อมูล",
      },
      { status: 400 }
    );
  }

  const validated: WorkshopRegistrationPayload = {
    fullName: raw.fullName.trim().slice(0, 120),
    contact: raw.contact.trim().slice(0, 120),
    email: isNonEmptyString(raw.email) ? raw.email.trim().slice(0, 160) : undefined,
    sessionId: raw.sessionId.trim().slice(0, 32),
    note: isNonEmptyString(raw.note) ? raw.note.trim().slice(0, 400) : undefined,
    photoOptOut: raw.photoOptOut === true,
    consentRequired: true,
    consentMarketing: raw.consentMarketing === true,
    attribution:
      raw.attribution && typeof raw.attribution === "object"
        ? (raw.attribution as WorkshopRegistrationPayload["attribution"])
        : undefined,
  };

  const webhook = process.env.WORKSHOP_REGISTRATION_WEBHOOK_URL;
  if (!webhook) {
    return NextResponse.json(
      {
        ok: false,
        error: "ระบบลงทะเบียนยังไม่บันทึกข้อมูลจริง จึงยังรับสำรองที่นั่งไม่ได้",
      },
      { status: 503 }
    );
  }

  const submittedAt = new Date().toISOString();
  const referenceCode = `HD-${validated.sessionId}-${Date.now().toString(36).toUpperCase().slice(-5)}`;

  try {
    const upstream = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...validated,
        referenceCode,
        submittedAt,
        policyVersion: "pdpa-v1.0",
      }),
    });
    if (!upstream.ok) {
      return NextResponse.json(
        { ok: false, error: "ยังบันทึกข้อมูลไม่สำเร็จ กรุณาลองใหม่หรือทักทาง LINE" },
        { status: 502 }
      );
    }
  } catch {
    return NextResponse.json(
      { ok: false, error: "ยังเชื่อมต่อระบบบันทึกข้อมูลไม่ได้ กรุณาลองใหม่หรือทักทาง LINE" },
      { status: 502 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      referenceCode,
      submittedAt,
      policyVersion: "pdpa-v1.0",
      sessionId: validated.sessionId,
      message: "ได้รับข้อมูลการลงทะเบียนเรียบร้อยแล้ว ทีมหอมดีจะติดต่อกลับเพื่อยืนยันที่นั่งภายใน 24 ชั่วโมง",
    },
    { status: 201 }
  );
}
