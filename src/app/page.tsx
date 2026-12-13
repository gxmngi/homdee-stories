import { JournalHome } from "@/components/sections/JournalHome";
import { buildPageMetadata, SITE_CONFIG } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "หน้าแรก",
  description: SITE_CONFIG.tagline,
  path: "/",
});
export default function HomePage() {
  return <JournalHome />;
}
