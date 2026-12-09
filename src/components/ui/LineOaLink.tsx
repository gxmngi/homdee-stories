"use client";

import { useEffect, useState, type ReactNode } from "react";
import { buildLineOaUrl, readStoredAttribution } from "@/lib/attribution";
import { SITE_CONFIG } from "@/lib/seo";

interface LineOaLinkProps {
  children: ReactNode;
  fallbackContentId?: string;
  prefillMessage?: string;
  className?: string;
}

export function LineOaLink({
  children,
  fallbackContentId,
  prefillMessage,
  className = "",
}: LineOaLinkProps) {
  const baseHref = buildLineOaUrl(
    SITE_CONFIG.lineOaUrl,
    {},
    fallbackContentId,
    prefillMessage
  );
  const [href, setHref] = useState(baseHref);

  useEffect(() => {
    const stored = readStoredAttribution();
    const resolved = buildLineOaUrl(
      SITE_CONFIG.lineOaUrl,
      stored,
      fallbackContentId,
      prefillMessage
    );
    if (resolved !== baseHref) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setHref(resolved);
    }
  }, [baseHref, fallbackContentId, prefillMessage]);

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}
