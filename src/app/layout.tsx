import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/styles/globals.css";
import { fontVariablesClass } from "@/lib/fonts";
import { SITE_CONFIG, buildOrganizationJsonLd, buildWebsiteJsonLd } from "@/lib/seo";
import { Providers } from "@/components/layout/Providers";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileQuietDock } from "@/components/layout/MobileQuietDock";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} (${SITE_CONFIG.nameEn})`,
    template: `%s | ${SITE_CONFIG.name} (${SITE_CONFIG.nameEn})`,
  },
  description: SITE_CONFIG.tagline,
  openGraph: {
    type: "website",
    locale: SITE_CONFIG.locale,
    siteName: `${SITE_CONFIG.name} (${SITE_CONFIG.nameEn})`,
    title: `${SITE_CONFIG.name} (${SITE_CONFIG.nameEn})`,
    description: SITE_CONFIG.tagline,
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const websiteJsonLd = buildWebsiteJsonLd();
  const organizationJsonLd = buildOrganizationJsonLd();

  return (
    <html
      lang="th"
      data-font-scale="normal"
      suppressHydrationWarning
      className={fontVariablesClass}
    >
      <body className="flex min-h-screen flex-col">
        <a href="#main-content" className="skip-link">
          ข้ามไปยังเนื้อหาหลัก
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Providers>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <div className="pb-16 md:pb-0">
            <SiteFooter />
          </div>
          <MobileQuietDock />
        </Providers>
      </body>
    </html>
  );
}
