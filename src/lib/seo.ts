import type { Metadata } from "next";

export const BRAND_BYLINE = "ทีมหอมดี";

export const SOCIAL_PROFILES = [
  { label: "TikTok", href: "https://www.tiktok.com/@homdee.story" },
  {
    label: "Facebook",
    href: "https://www.facebook.com/people/%E0%B8%AB%E0%B8%AD%E0%B8%A1%E0%B8%94%E0%B8%B5-%E0%B8%A1%E0%B8%B5%E0%B9%80%E0%B8%A3%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B9%80%E0%B8%A5%E0%B9%88%E0%B8%B2/61590656532902/",
  },
] as const;

export const SITE_CONFIG = {
  name: "หอมดี มีเรื่องเล่า",
  nameEn: "Homdee Stories",
  tagline: "คลังความรู้เรื่องกลิ่นจากพืช การอยู่กับกลิ่นในบ้าน และข้อควรระวังสำหรับทุกวัย",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://homdeestories.com",
  locale: "th_TH",
  language: "th-TH",
} as const;

interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  /** Use the title as-is, without the layout template. */
  absolute?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
  absolute = false,
}: PageSeoInput): Metadata {
  const canonicalUrl = new URL(path, SITE_CONFIG.url).toString();
  const brandedTitle = title.includes(SITE_CONFIG.name) ? title : `${title} · ${SITE_CONFIG.name}`;

  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type,
      locale: SITE_CONFIG.locale,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      title: brandedTitle,
      description,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: brandedTitle,
      description,
    },
  };
}

export function buildWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    alternateName: SITE_CONFIG.nameEn,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.tagline,
    inLanguage: SITE_CONFIG.language,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_CONFIG.url}/articles?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    alternateName: SITE_CONFIG.nameEn,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.tagline,
    sameAs: SOCIAL_PROFILES.map((profile) => profile.href),
  };
}

export function buildArticleJsonLd(input: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  author: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    url: input.url,
    mainEntityOfPage: input.url,
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    image: input.image,
    author: {
      "@type": "Organization",
      name: input.author,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    inLanguage: SITE_CONFIG.language,
  };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, SITE_CONFIG.url).toString(),
    })),
  };
}
