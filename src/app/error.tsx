"use client";

import Link from "@/components/ui/NavigationLink";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-[62vh] max-w-[40rem] flex-col justify-center gap-6 px-6 py-20">
      <h1 className="font-serif text-[2.125rem] leading-[1.38] text-[color:var(--ink)]">
        <span className="thai-phrase">หน้านี้เปิดไม่ขึ้น</span>
      </h1>
      <p className="text-[1.0625rem] leading-[1.85] text-[color:var(--color-text-secondary)]">
        เกิดข้อผิดพลาดระหว่างแสดงหน้า ลองอีกครั้งได้ หรือกลับไปที่หน้าแรก
      </p>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
        <button type="button" onClick={() => reset()} className="btn btn-primary">
          ลองอีกครั้ง
        </button>
        <Link href="/" className="editorial-link">
          กลับหน้าแรก
        </Link>
      </div>
    </div>
  );
}
