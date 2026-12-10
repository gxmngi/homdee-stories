import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/seo";
import { WORKSHOP_ENABLED } from "@/lib/features";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: WORKSHOP_ENABLED ? ["/api/"] : ["/api/", "/workshop"],
      },
    ],
    sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
  };
}
