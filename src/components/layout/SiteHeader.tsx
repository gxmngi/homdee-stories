"use client";

import { useEffect, useState, useTransition, type FormEvent } from "react";
import Link, { NavigationIndicator } from "@/components/ui/NavigationLink";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { FontScaleToggle } from "@/components/layout/FontScaleToggle";
import { LineOaLink } from "@/components/ui/LineOaLink";
import { WORKSHOP_ENABLED } from "@/lib/features";

const NAV_ITEMS = [
  { href: "/articles", label: "คลังเรื่องเล่า" },
  { href: "/#scent-index", label: "สารบัญกลิ่น" },
  { href: "/quiz", label: "แบบสำรวจกลิ่น" },
  ...(WORKSHOP_ENABLED ? [{ href: "/workshop", label: "Workshop" }] : []),
  { href: "/about", label: "เกี่ยวกับเรา" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchPending, startSearch] = useTransition();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActivePath = (href: string) => {
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    startSearch(() => {
      router.push(trimmed ? `/articles?q=${encodeURIComponent(trimmed)}` : "/articles");
    });
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40">
      {/* A. Top Anchor Bar (Deep Botanical Ink #1C241E, Master 1260px Rail) */}
      <div className="min-h-[34px] bg-[#1C241E] text-[#F2EFE9] antialiased">
        <div className="mx-auto flex min-h-[34px] max-w-[1260px] items-center justify-between gap-4 px-6 md:px-12">
          <p className="truncate text-[0.8125rem] font-normal text-[#F2EFE9]">
            <span className="sm:hidden">หอมดี มีเรื่องเล่า</span>
            <span className="hidden sm:inline">คลังความรู้เรื่องกลิ่นธรรมชาติและชีวิตประจำวัน</span>
          </p>

          <div className="hidden shrink-0 sm:block">
            <FontScaleToggle variant="dark-bar" />
          </div>
        </div>
      </div>

      {/* B. Single-Row Main Header (Matte Crisp Warm Ivory #FCFBF8, Master 1260px Rail) */}
      <div
        className={`border-b bg-[#FCFBF8] transition-[border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isScrolled ? "border-[#D6D0C4] shadow-[0_1px_0_rgba(25,24,22,0.04)]" : "border-[#E5E0D6]"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1260px] items-center justify-between gap-4 px-6 md:px-12">
          {/* Left: Distinctive Editorial Wordmark Lockup + Inline Nav */}
          <div className="flex min-w-0 items-center">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex min-h-12 shrink-0 items-center gap-2.5 no-underline"
            >
              <span className="latin-track font-serif text-[1.25rem] font-medium text-[#191816]">
                HOMDEE
              </span>
              <span aria-hidden="true" className="text-[0.875rem] text-[#B8B1A5]">
                |
              </span>
              <span className="font-serif text-[0.9375rem] font-medium text-[#2C2A27]">หอมดี</span>
            </Link>

            <nav
              aria-label="เมนูหลัก"
              className="ml-8 hidden items-center gap-5 lg:flex xl:ml-10 xl:gap-7"
            >
              {NAV_ITEMS.map((item) => {
                const active = isActivePath(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex min-h-12 shrink-0 items-center text-[0.875rem] font-normal text-[#191816] transition-colors duration-200 hover:text-[#465645] hover:underline hover:decoration-1 hover:underline-offset-[7px] ${
                      active ? "font-medium underline decoration-1 underline-offset-[7px]" : ""
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right: Minimal Underline Search + Clean LINE Link with Subtle Olive Dot */}
          <div className="hidden shrink-0 items-center gap-5 lg:flex xl:gap-6">
            <form
              onSubmit={handleSearchSubmit}
              role="search"
              className="relative flex items-center"
            >
              <label htmlFor="header-search" className="sr-only">
                ค้นหาเรื่องกลิ่น
              </label>
              <input
                id="header-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหาเรื่องกลิ่น..."
                className="w-[155px] border-b border-[#D6D0C4] bg-transparent py-1.5 pr-8 text-[0.8125rem] text-[#191816] placeholder:text-[#6B655C] transition-colors duration-200 focus:border-[#191816] focus:outline-none xl:w-[180px]"
              />
              <button
                type="submit"
                aria-label="ค้นหา"
                className="absolute right-0 inline-flex h-10 w-8 items-center justify-end text-[#5E5951] transition-colors hover:text-[#191816]"
              >
                <Search className="h-[15px] w-[15px] stroke-[1.5]" aria-hidden="true" />
              </button>
            </form>

            <LineOaLink
              fallbackContentId="HEADER-LINE"
              prefillMessage="สวัสดีครับ/ค่ะ ติดต่อจากเว็บไซต์หอมดี มีเรื่องเล่า"
              className="inline-flex min-h-12 shrink-0 items-center gap-2 text-[0.875rem] font-normal text-[#191816] transition-colors duration-200 hover:text-[#465645]"
            >
              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#465645]" />
              <span>คุยทาง LINE</span>
            </LineOaLink>
          </div>

          {/* Mobile Controls (Strict >=48px Touch Targets) */}
          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <div className="sm:hidden">
              <FontScaleToggle variant="compact" />
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? "ปิดเมนู" : "เปิดเมนู"}
              className="tactile-press inline-flex min-h-12 min-w-12 items-center justify-center border border-[#E5E0D6] text-[#191816] hover:border-[#191816]"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Clean Navigation Drawer */}
      <div hidden={!mobileMenuOpen}>
        <div
          id="mobile-nav-drawer"
          className="fixed inset-0 top-[98px] z-50 overflow-y-auto bg-[#FCFBF8] lg:hidden"
        >
          <div className="mx-auto flex min-h-full max-w-[1220px] flex-col justify-between px-6 py-6 md:px-10">
            <div className="space-y-6">
              <form onSubmit={handleSearchSubmit} role="search" className="relative">
                <label htmlFor="mobile-header-search" className="sr-only">
                  ค้นหาเรื่องกลิ่น
                </label>
                <input
                  id="mobile-header-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ค้นหาเรื่องกลิ่น..."
                  className="min-h-12 w-full border-b border-[#191816] bg-transparent py-2 pr-8 text-base text-[#191816] placeholder:text-[#6B655C] focus:outline-none"
                />
                <Search
                  className="pointer-events-none absolute top-1/2 right-1 h-4 w-4 -translate-y-1/2 text-[#5E5951]"
                  aria-hidden="true"
                />
              </form>

              <nav aria-label="เมนูหลักมือถือ" className="divide-y divide-[#E5E0D6]">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-14 items-center font-serif text-2xl text-[#191816]"
                >
                  หน้าแรก
                </Link>
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-14 items-center font-serif text-2xl text-[#191816]"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="border-t border-[#E5E0D6] pt-4">
                <FontScaleToggle variant="light" />
              </div>
            </div>

            <div className="mt-8 border-t border-[#E5E0D6] pt-5">
              <LineOaLink
                fallbackContentId="MOBILE-MENU-LINE"
                prefillMessage="สวัสดีครับ/ค่ะ ติดต่อจากเมนูมือถือเว็บไซต์หอมดี มีเรื่องเล่า"
                className="inline-flex min-h-12 items-center gap-2 text-base text-[#191816] underline decoration-1 underline-offset-[6px]"
              >
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#465645]" />
                <span>คุยทาง LINE OA →</span>
              </LineOaLink>
            </div>
          </div>
        </div>
      </div>
      {searchPending && <NavigationIndicator />}
    </header>
  );
}
