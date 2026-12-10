import type { Metadata } from "next";

export const SITE_CONFIG = {
  name: "หอมดี มีเรื่องเล่า",
  nameEn: "Homdee Stories",
  tagline: "พื้นที่ความรู้เรื่องกลิ่นธรรมชาติ การจัดบรรยากาศบ้าน และข้อควรระวังสำหรับทุกวัย",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://homdeestories.com",
  locale: "th_TH",
  language: "th-TH",
  lineOaUrl: process.env.NEXT_PUBLIC_LINE_OA_URL ?? "https://line.me/R/ti/p/@homdeestories",
} as const;

interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
}: PageSeoInput): Metadata {
  const canonicalUrl = new URL(path, SITE_CONFIG.url).toString();

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type,
      locale: SITE_CONFIG.locale,
      url: canonicalUrl,
      siteName: `${SITE_CONFIG.name} (${SITE_CONFIG.nameEn})`,
      title,
      description,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function buildWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${SITE_CONFIG.name} (${SITE_CONFIG.nameEn})`,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.tagline,
    inLanguage: SITE_CONFIG.language,
  };
}

export function buildArticleJsonLd(input: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  author: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    url: input.url,
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    author: {
      "@type": "Organization",
      name: input.author,
    },
    publisher: {
      "@type": "Organization",
      name: `${SITE_CONFIG.name} (${SITE_CONFIG.nameEn})`,
    },
    inLanguage: SITE_CONFIG.language,
  };
}
