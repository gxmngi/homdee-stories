"use client";

import Link from "@/components/ui/NavigationLink";
import { usePathname } from "next/navigation";
import { BookOpen, Compass, Home, MessageCircle } from "lucide-react";
import { motion } from "motion/react";
import { LineOaLink } from "@/components/ui/LineOaLink";
import { TAB_SPRING } from "@/lib/motion-tokens";

const DOCK_ITEMS = [
  {
    key: "home",
    href: "/",
    label: "หน้าแรก",
    icon: Home,
    match: (path: string) => path === "/",
  },
  {
    key: "articles",
    href: "/articles",
    label: "คลังเรื่องเล่า",
    icon: BookOpen,
    match: (path: string) => path === "/articles" || path.startsWith("/articles/"),
  },
  {
    key: "quiz",
    href: "/quiz",
    label: "ทำ Quiz",
    icon: Compass,
    match: (path: string) => path === "/quiz" || path.startsWith("/quiz/"),
  },
] as const;

/**
 * Quiet-Luxury Mobile Thumb-Zone Dock (md:hidden).
 * Sharp 90-degree warm-ivory bar with 1px hairline border and spring active indicator.
 */
export function MobileQuietDock() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="เมนูด่วนสำหรับมือถือ"
      className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#E5E0D6] bg-[#FCFBF8] pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="mx-auto grid h-16 max-w-md grid-cols-4">
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.match(pathname);
          return (
            <Link
              key={item.key}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`tactile-press relative flex min-h-12 flex-col items-center justify-center gap-1 text-[0.78rem] transition-colors ${
                isActive ? "font-medium text-[#191816]" : "text-[#5E5951] hover:text-[#191816]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="mobile-dock-active"
                  transition={TAB_SPRING}
                  className="absolute top-0 right-4 left-4 h-[1.5px] bg-[#191816]"
                />
              )}
              <Icon className="h-[18px] w-[18px] stroke-[1.5]" aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          );
        })}

        <LineOaLink
          fallbackContentId="MOBILE-DOCK-LINE"
          prefillMessage="สวัสดีครับ/ค่ะ ติดต่อจากแถบเมนูด่วนเว็บไซต์หอมดี มีเรื่องเล่า"
          className="tactile-press relative flex flex-col items-center justify-center gap-1 text-[0.78rem] text-[#465645] transition-colors hover:text-[#191816]"
        >
          <span className="relative inline-flex">
            <MessageCircle className="h-[18px] w-[18px] stroke-[1.5]" aria-hidden="true" />
            <span
              aria-hidden="true"
              className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-[#465645]"
            />
          </span>
          <span>LINE OA</span>
        </LineOaLink>
      </div>
    </nav>
  );
}
