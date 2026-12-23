"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import NextLink, { useLinkStatus } from "next/link";
import { HomdeeLoading } from "@/components/ui/HomdeeMark";

import styles from "./NavigationLink.module.css";

const PendingNavigation = createContext<() => () => void>(() => () => {});

export function NavigationFeedback({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(false);
  const pending = useRef(0);
  const timer = useRef<number | undefined>(undefined);

  // Keep a single reveal across the handoff from Link to a streamed route.
  const begin = useCallback(() => {
    if (++pending.current === 1 && timer.current === undefined) {
      timer.current = window.setTimeout(() => setVisible(true), 180);
    }
    return () => {
      if (--pending.current === 0) {
        queueMicrotask(() => {
          if (pending.current) return;
          window.clearTimeout(timer.current);
          timer.current = undefined;
          setVisible(false);
        });
      }
    };
  }, []);

  return (
    <PendingNavigation.Provider value={begin}>
      {children}
      <div className={styles.veil} data-visible={visible} aria-hidden={!visible}>
        <HomdeeLoading label="กำลังเปิดหน้า" />
      </div>
    </PendingNavigation.Provider>
  );
}

export function NavigationIndicator() {
  const begin = useContext(PendingNavigation);
  useEffect(begin, [begin]);
  return null;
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
  const skip =
    typeof href === "string"
      ? href === "/" || href.startsWith("#") || href.startsWith("/#")
      : href.pathname === "/" || (!href.pathname && href.hash);

  return (
    <NextLink href={href} {...props}>
      {children}
      {!skip && <LinkIndicator />}
    </NextLink>
  );
}
