import { preload } from "react-dom";
import { ToastMagazineHome } from "@/components/sections/ToastMagazineHome";
import { BotanicalScentIndexSection } from "@/components/sections/BotanicalScentIndexSection";
import { InteractiveOlfactoryPyramidSection } from "@/components/sections/InteractiveOlfactoryPyramidSection";
import { ScentMemoryCommunitySection } from "@/components/sections/ScentMemoryCommunitySection";
import { EditorialFeaturePairSection } from "@/components/sections/EditorialFeaturePairSection";
import { getAllArticles } from "@/lib/mdx";
import { buildPageMetadata, SITE_CONFIG } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "หน้าแรก",
  description: SITE_CONFIG.tagline,
  path: "/",
});

export default function HomePage() {
  preload("/videos/posters/hero-ritual-tea.jpg", { as: "image", fetchPriority: "high" });
  const articles = getAllArticles();

  return (
    <>
      <ToastMagazineHome articles={articles} />
      <BotanicalScentIndexSection />
      <InteractiveOlfactoryPyramidSection />
      <ScentMemoryCommunitySection />
      <EditorialFeaturePairSection />
    </>
  );
}
