"use client";

import type { ComponentProps } from "react";
import { createPortal } from "react-dom";
import NextLink, { useLinkStatus } from "next/link";
import { HomdeeLoading } from "@/components/ui/HomdeeMark";

import styles from "./NavigationLink.module.css";

export function NavigationIndicator() {
  return createPortal(
    <div className={styles.notice}>
      <HomdeeLoading label="กำลังเปิดหน้า" />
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
