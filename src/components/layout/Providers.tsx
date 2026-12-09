"use client";

import { useEffect, type ReactNode } from "react";
import { CalmMotionProvider } from "@/components/motion/CalmMotionProvider";
import { FontScaleProvider } from "@/components/layout/FontScaleContext";
import { extractAttributionFromSearch, persistAttribution } from "@/lib/attribution";

function AttributionCapture() {
  useEffect(() => {
    const incoming = extractAttributionFromSearch(
      window.location.search,
      window.location.pathname
    );
    persistAttribution(incoming);
  }, []);

  return null;
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <CalmMotionProvider>
      <FontScaleProvider>
        <AttributionCapture />
        {children}
      </FontScaleProvider>
    </CalmMotionProvider>
  );
}
