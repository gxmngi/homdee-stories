"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Compass, Home } from "lucide-react";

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
    label: "เรื่องเล่า",
    icon: BookOpen,
    match: (path: string) => path === "/articles" || path.startsWith("/articles/"),
  },
  {
    key: "quiz",
    href: "/quiz",
    label: "หากลิ่น",
    icon: Compass,
    match: (path: string) => path === "/quiz" || path.startsWith("/quiz/"),
  },
] as const;

export function MobileQuietDock() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="เมนูด่วนสำหรับมือถือ"
      className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#E5E0D6] bg-[#FCFBF8] pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="mx-auto grid h-16 max-w-md grid-cols-3">
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.match(pathname);
          return (
            <Link
              key={item.key}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`relative flex min-h-12 flex-col items-center justify-center gap-1 text-[0.8125rem] ${
                isActive ? "font-medium text-[#191816]" : "text-[#5E5951] hover:text-[#191816]"
              }`}
            >
              {isActive ? (
                <span className="absolute top-0 right-4 left-4 h-[1.5px] bg-[#191816]" />
              ) : null}
              <Icon className="h-[18px] w-[18px] stroke-[1.5]" aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
