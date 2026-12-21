import type { Metadata } from "next";
import Link from "@/components/ui/NavigationLink";

export const metadata: Metadata = {
  title: "ไม่พบหน้านี้",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[62vh] max-w-[40rem] flex-col justify-center gap-6 px-6 py-20">
      <p className="font-serif text-[0.9375rem] text-[color:var(--sea)]">404</p>
      <h1 className="font-serif text-[2.125rem] leading-[1.38] text-[color:var(--ink)]">
        <span className="thai-phrase">หน้านี้ยังไม่ได้ถูกเล่า</span>
      </h1>
      <p className="text-[1.0625rem] leading-[1.85] text-[color:var(--color-text-secondary)]">
        ลิงก์อาจเก่า หรือหน้านี้ไม่ได้อยู่บนเว็บแล้ว กลับไปอ่านเรื่องที่มีอยู่ได้จากด้านล่าง
      </p>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
        <Link href="/" className="btn btn-primary">
          กลับหน้าแรก
        </Link>
        <Link href="/articles" className="editorial-link">
          คลังเรื่องเล่า
        </Link>
      </div>
    </div>
  );
}
