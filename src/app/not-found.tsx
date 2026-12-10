import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ไม่พบหน้านี้",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-[40rem] flex-col justify-center gap-6 px-6 py-20">
      <p className="text-[0.9375rem] text-[var(--color-text-secondary)]">404</p>
      <h1>หน้านี้ยังไม่ได้ถูกเล่า</h1>
      <p className="text-[1.0625rem] leading-[1.85] text-[var(--color-text-secondary)]">
        ลิงก์อาจเก่า หรือหน้านี้ไม่ได้อยู่บนเว็บแล้ว กลับไปอ่านเรื่องที่มีอยู่ได้จากสองทางนี้
      </p>
      <div className="flex flex-wrap gap-6">
        <Link href="/articles" className="editorial-button">
          คลังเรื่องเล่า
        </Link>
        <Link href="/quiz" className="editorial-link">
          แบบสำรวจกลิ่น
        </Link>
      </div>
    </div>
  );
}
