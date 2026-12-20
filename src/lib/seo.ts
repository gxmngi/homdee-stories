import type { Metadata } from "next";

/** Owner's LINE Official Account, verified via the original lin.ee redirect. */
export const LINE_OA_URL = "https://line.me/R/ti/p/%40611hxcuf";

export const SOCIAL_PROFILES = [
  { label: "TikTok", href: "https://www.tiktok.com/@homdee.story" },
  {
    label: "Facebook",
    href: "https://www.facebook.com/people/%E0%B8%AB%E0%B8%AD%E0%B8%A1%E0%B8%94%E0%B8%B5-%E0%B8%A1%E0%B8%B5%E0%B9%80%E0%B8%A3%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B9%80%E0%B8%A5%E0%B9%88%E0%B8%B2/61590656532902/",
  },
  { label: "LINE", href: LINE_OA_URL },
] as const;

function resolveSiteUrl(): string {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.NODE_ENV !== "production") {
    return configuredUrl ?? "http://localhost:3000";
  }

  const error = "Set NEXT_PUBLIC_SITE_URL to the site's public HTTPS origin before building.";
  let url: URL;
  try {
    url = new URL(configuredUrl ?? "");
  } catch {
    throw new Error(error);
  }

  const hostname = url.hostname.replace(/\.$/, "");
  if (
    url.protocol !== "https:" ||
    !hostname.includes(".") ||
    hostname.endsWith(".localhost") ||
    /^[\d.]+$/.test(hostname) ||
    url.pathname !== "/" ||
    url.search ||
    url.hash ||
    url.username ||
    url.password
  ) {
    throw new Error(error);
  }

  return url.origin;
}

export const SITE_CONFIG = {
  name: "หอมดี มีเรื่องเล่า",
  nameEn: "Homdee Stories",
  tagline: "พื้นที่ความรู้เรื่องกลิ่นธรรมชาติ การจัดบรรยากาศบ้าน และข้อควรระวังสำหรับทุกวัย",
  url: resolveSiteUrl(),
  locale: "th_TH",
  language: "th-TH",
  lineOaUrl: LINE_OA_URL,
} as const;

interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  imageAlt?: string;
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
  const brandedTitle = title.includes(SITE_CONFIG.name) ? title : `${title} · ${SITE_CONFIG.name}`;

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
    publisher: { "@id": `${SITE_CONFIG.url}/#organization` },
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
    "@id": `${SITE_CONFIG.url}/#organization`,
    name: SITE_CONFIG.name,
    alternateName: SITE_CONFIG.nameEn,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.tagline,
    logo: `${SITE_CONFIG.url}/story/homdee.png`,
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
    ...(input.image ? { image: [input.image] } : {}),
    author: {
      "@type": "Organization",
      name: input.author,
      url: SITE_CONFIG.url,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    inLanguage: SITE_CONFIG.language,
  };
}
