"use client";

import type { ComponentProps, CSSProperties } from "react";
import { createPortal } from "react-dom";
import NextLink, { useLinkStatus } from "next/link";
import { BREATHE_EASE, CALM_EASE, DURATION } from "@/lib/motion-tokens";
import styles from "./NavigationLink.module.css";

const timing = {
  "--notice-delay": `${DURATION.micro}s`,
  "--notice-enter": `${DURATION.micro}s`,
  "--notice-ease": `cubic-bezier(${CALM_EASE.join(",")})`,
  "--page-turn": `${2 * DURATION.slow}s`,
  "--page-ease": `cubic-bezier(${BREATHE_EASE.join(",")})`,
} as CSSProperties;

export function NavigationIndicator() {
  return createPortal(
    <div className={styles.notice} role="status" style={timing}>
      <span className={styles.book} aria-hidden="true">
        <span className={styles.leaf} />
      </span>
      <span className={styles.label}>กำลังเปิดหน้า</span>
    </div>,
    document.body
  );
}

function LinkIndicator() {
  const { pending } = useLinkStatus();
  return pending ? <NavigationIndicator /> : null;
}

export default function NavigationLink({
  children,
  href,
  ...props
}: ComponentProps<typeof NextLink>) {
  const hasFragment = typeof href === "string" ? href.includes("#") : Boolean(href.hash);

  return (
    <NextLink href={href} {...props}>
      {children}
      {!hasFragment && <LinkIndicator />}
    </NextLink>
  );
}
