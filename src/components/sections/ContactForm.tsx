"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          consent: data.get("consent") === "yes",
          company: data.get("company"),
        }),
      });
      const payload = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!response.ok || payload?.ok !== true) {
        setStatus("error");
        setError(payload?.error || "ส่งข้อความไม่สำเร็จ ลองอีกครั้งในอีกสักครู่");
        return;
      }
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
      setError("ส่งข้อความไม่สำเร็จ ลองอีกครั้งในอีกสักครู่");
    }
  };

  if (status === "sent") {
    return (
      <p role="status" className="border border-[var(--color-border-strong)] px-5 py-6 text-[1.0625rem] leading-[1.8]">
        ส่งถึงทีมหอมดีแล้ว เราจะตอบทางอีเมลที่คุณให้ไว้
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <div className="space-y-2">
        <label htmlFor="contact-name" className="block text-[1rem]">
          ชื่อ
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          maxLength={120}
          className="min-h-12 w-full border border-[var(--color-border-subtle)] bg-transparent px-3 text-[1rem] focus:border-[var(--color-border-strong)] focus:outline-none"
        />
      </div>
      <div className="space-y-2">
        <label htmlFor="contact-email" className="block text-[1rem]">
          อีเมลสำหรับตอบกลับ
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          maxLength={160}
          className="min-h-12 w-full border border-[var(--color-border-subtle)] bg-transparent px-3 text-[1rem] focus:border-[var(--color-border-strong)] focus:outline-none"
        />
      </div>
      <div className="space-y-2">
        <label htmlFor="contact-message" className="block text-[1rem]">
          ข้อความ
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          maxLength={4000}
          className="w-full border border-[var(--color-border-subtle)] bg-transparent px-3 py-3 text-[1rem] leading-[1.7] focus:border-[var(--color-border-strong)] focus:outline-none"
        />
      </div>
      <label className="flex items-start gap-3 text-[1rem] leading-[1.7]">
        <input
          type="checkbox"
          name="consent"
          value="yes"
          required
          className="mt-1 h-5 w-5"
        />
        <span>ยินยอมให้ทีมหอมดีใช้ชื่อ อีเมล และข้อความนี้เพื่อตอบกลับเท่านั้น</span>
      </label>
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="contact-company">บริษัท</label>
        <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {status === "error" ? (
        <p role="alert" className="text-[1rem] text-[var(--color-clay-text)]">
          {error}
        </p>
      ) : null}
      <button type="submit" className="editorial-button" disabled={status === "sending"}>
        {status === "sending" ? "กำลังส่ง" : "ส่งข้อความ"}
      </button>
    </form>
  );
}
