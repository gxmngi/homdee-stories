import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

const hits = new Map<string, number[]>();

function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "local";
}

function limited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((stamp) => now - stamp < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export async function POST(request: Request) {
  if (limited(clientKey(request))) {
    return NextResponse.json(
      { ok: false, error: "ส่งข้อความถี่เกินไป รอสักครู่แล้วลองใหม่" },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "ข้อมูลที่ส่งมาอ่านไม่ได้" }, { status: 400 });
  }

  if (!isRecord(body)) {
    return NextResponse.json({ ok: false, error: "ข้อมูลที่ส่งมาไม่ถูกต้อง" }, { status: 400 });
  }

  if (typeof body.company === "string" && body.company.trim() !== "") {
    return NextResponse.json({ ok: false, error: "ส่งข้อความไม่สำเร็จ" }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim().slice(0, 120) : "";
  const email = typeof body.email === "string" ? body.email.trim().slice(0, 160) : "";
  const message = typeof body.message === "string" ? body.message.trim().slice(0, 4000) : "";
  const consent = body.consent === true;

  if (!name || !email || !message || !consent) {
    return NextResponse.json(
      { ok: false, error: "กรอกชื่อ อีเมล ข้อความ และติ๊กความยินยอมให้ครบ" },
      { status: 400 },
    );
  }

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "อีเมลนี้ใช้ไม่ได้" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    return NextResponse.json(
      {
        ok: false,
        error: "ยังส่งถึงทีมหอมดีไม่ได้ เพราะระบบอีเมลยังไม่ได้ตั้งค่า",
      },
      { status: 503 },
    );
  }

  let response: Response;
  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `ข้อความจากเว็บหอมดี: ${name}`,
        text: [`ชื่อ: ${name}`, `อีเมล: ${email}`, "", message].join("\n"),
      }),
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "ส่งข้อความไม่สำเร็จ ลองอีกครั้งในอีกสักครู่" },
      { status: 502 },
    );
  }

  if (!response.ok) {
    return NextResponse.json(
      { ok: false, error: "ส่งข้อความไม่สำเร็จ ลองอีกครั้งในอีกสักครู่" },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
