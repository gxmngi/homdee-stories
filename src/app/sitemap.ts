import type { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/mdx";
import { SITE_CONFIG } from "@/lib/seo";
import { WORKSHOP_ENABLED } from "@/lib/features";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_CONFIG.url,
      lastModified: new Date("2026-12-03"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_CONFIG.url}/articles`,
      lastModified: new Date("2026-12-03"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_CONFIG.url}/quiz`,
      lastModified: new Date("2026-12-03"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    ...(WORKSHOP_ENABLED
      ? [
          {
            url: `${SITE_CONFIG.url}/workshop`,
            lastModified: new Date("2026-12-03"),
            changeFrequency: "weekly" as const,
            priority: 0.85,
          },
        ]
      : []),
    {
      url: `${SITE_CONFIG.url}/about`,
      lastModified: new Date("2026-12-03"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_CONFIG.url}/privacy`,
      lastModified: new Date("2026-12-03"),
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  const articleRoutes: MetadataRoute.Sitemap = getAllArticles().map((article) => ({
    url: `${SITE_CONFIG.url}/articles/${article.slug}`,
    lastModified: new Date(article.updatedAt ?? article.publishedAt ?? "2026-12-03"),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...articleRoutes];
}
