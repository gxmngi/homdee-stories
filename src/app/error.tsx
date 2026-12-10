"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-[40rem] flex-col justify-center gap-6 px-6 py-20">
      <h1>หน้านี้เปิดไม่ขึ้น</h1>
      <p className="text-[1.0625rem] leading-[1.85] text-[var(--color-text-secondary)]">
        เกิดข้อผิดพลาดระหว่างแสดงหน้า ลองอีกครั้งได้ หรือเขียนถึงทีมหอมดีถ้ายังติดอยู่
      </p>
      <div className="flex flex-wrap gap-6">
        <button type="button" onClick={() => reset()} className="editorial-button">
          ลองอีกครั้ง
        </button>
        <a href="/contact" className="editorial-link">
          เขียนถึงทีมหอมดี
        </a>
      </div>
    </div>
  );
}
