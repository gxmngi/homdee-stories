import type { Metadata } from "next";
import Link from "@/components/ui/NavigationLink";
import { FadeIn } from "@/components/motion/FadeIn";
import { HomdeeMark } from "@/components/ui/HomdeeMark";

export const metadata: Metadata = {
  title: "สมาชิก",
  description: "พื้นที่สมาชิกหอมดี มีเรื่องเล่า — Coming soon",
  robots: { index: false, follow: false },
};

export default function MemberPage() {
  return (
    <section
      aria-labelledby="member-heading"
      className="mx-auto flex min-h-[65vh] max-w-[38rem] flex-col items-center justify-center gap-5 px-6 py-20 text-center"
    >
      <FadeIn delay={0}>
        <div
          style={{ "--mark-size": "3.75rem" } as React.CSSProperties}
          className="text-[color:var(--ink)]"
        >
          <HomdeeMark />
        </div>
      </FadeIn>
      <FadeIn delay={0.08}>
        <p
          lang="en"
          className="font-[family-name:var(--font-latin-serif)] text-[1.125rem] italic text-[color:var(--sea)]"
        >
          Coming soon
        </p>
      </FadeIn>
      <FadeIn delay={0.16}>
        <h1
          id="member-heading"
          className="text-balance font-serif text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.45] text-[color:var(--ink)]"
        >
          พื้นที่สมาชิกหอมดี
        </h1>
      </FadeIn>
      <FadeIn delay={0.24}>
        <p className="max-w-[34ch] text-[color:var(--color-text-secondary)]">
          กำลังเตรียมพื้นที่สำหรับเก็บเรื่องเล่าและบันทึกโทนกลิ่นของคุณ เร็วๆ นี้
        </p>
      </FadeIn>
      <FadeIn
        delay={0.32}
        className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 pt-3"
      >
        <Link href="/" className="btn btn-primary">
          กลับหน้าแรก
        </Link>
        <Link href="/articles" className="editorial-link">
          คลังเรื่องเล่า
        </Link>
      </FadeIn>
    </section>
  );
}
