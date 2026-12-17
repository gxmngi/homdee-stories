import { BrandIcon } from "./BrandIcon";
import type { ReactNode } from "react";
import { LINE_OA_URL, SITE_CONFIG } from "@/lib/seo";

interface LineOaLinkProps {
  children: ReactNode;
  showIcon?: boolean;
  fallbackContentId?: string;
  prefillMessage?: string;
  className?: string;
}

/**
 * Every LINE button points at the owner's Official Account.
 * If that URL is ever replaced with something else, the button is omitted
 * rather than shown with a placeholder account.
 */
export function LineOaLink({ children, showIcon = false, className = "" }: LineOaLinkProps) {
  if (SITE_CONFIG.lineOaUrl !== LINE_OA_URL) return null;

  return (
    <a href={LINE_OA_URL} className={showIcon ? "line-contact " + className : className}>
      {showIcon && <BrandIcon name="LINE" />}
      {children}
    </a>
  );
}
