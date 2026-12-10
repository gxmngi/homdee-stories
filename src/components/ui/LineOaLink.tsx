import type { ReactNode } from "react";
import { LINE_OA_URL, SITE_CONFIG } from "@/lib/seo";

interface LineOaLinkProps {
  children: ReactNode;
  fallbackContentId?: string;
  prefillMessage?: string;
  className?: string;
}

/**
 * Every LINE button points at the owner's Official Account.
 * If that URL is ever replaced with something else, the button is omitted
 * rather than shown with a placeholder account.
 */
export function LineOaLink({ children, className = "" }: LineOaLinkProps) {
  if (SITE_CONFIG.lineOaUrl !== LINE_OA_URL) return null;

  return (
    <a href={LINE_OA_URL} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}
