import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArticlesBrowser } from "@/components/sections/ArticlesBrowser";
import { getAllArticles } from "@/lib/mdx";
import { Studio } from "./Studio";

export const metadata = { title: "คู่มือออกแบบหอมดี", robots: { index: false, follow: false } };

export default function DesignSystemPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  return (
    <Studio>
      <Suspense fallback={<p>กำลังเปิดคลังเรื่องเล่า…</p>}>
        <ArticlesBrowser articles={getAllArticles()} />
      </Suspense>
    </Studio>
  );
}
