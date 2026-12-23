import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/styles/globals.css";
import { fontVariablesClass } from "@/lib/fonts";
import { SITE_CONFIG, buildOrganizationJsonLd, buildWebsiteJsonLd } from "@/lib/seo";
import { Providers } from "@/components/layout/Providers";
import { NavigationFeedback } from "@/components/ui/NavigationLink";
import { JournalHeader } from "@/components/layout/JournalHeader";
import "@/styles/journal.css";
import { SiteFooter } from "@/components/layout/SiteFooter";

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
    <html lang="th" suppressHydrationWarning className={fontVariablesClass}>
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
          <NavigationFeedback>
            <div className="journal-frame">
              <JournalHeader />
              <main id="main-content" tabIndex={-1}>
                {children}
              </main>
              <SiteFooter />
            </div>
          </NavigationFeedback>
        </Providers>
      </body>
    </html>
  );
}
