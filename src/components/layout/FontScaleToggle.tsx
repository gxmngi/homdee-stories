"use client";

import { useFontScale, type FontScale } from "@/components/layout/FontScaleContext";

const SCALE_OPTIONS: ReadonlyArray<{
  value: FontScale;
  label: string;
  ariaLabel: string;
}> = [
  { value: "normal", label: "ก", ariaLabel: "ขนาดตัวอักษรปกติ" },
  { value: "large", label: "ก+", ariaLabel: "ขนาดตัวอักษรใหญ่" },
  { value: "xlarge", label: "ก++", ariaLabel: "ขนาดตัวอักษรใหญ่พิเศษ" },
];

interface FontScaleToggleProps {
  variant?: "dark-bar" | "light" | "compact";
}

export function FontScaleToggle({ variant = "light" }: FontScaleToggleProps) {
  const { scale, setScale } = useFontScale();

  if (variant === "compact") {
    const nextMap: Record<FontScale, FontScale> = {
      normal: "large",
      large: "xlarge",
      xlarge: "normal",
    };
    const labelMap: Record<FontScale, string> = {
      normal: "ก",
      large: "ก+",
      xlarge: "ก++",
    };

    return (
      <button
        type="button"
        onClick={() => setScale(nextMap[scale])}
        aria-label={`สลับขนาดตัวอักษร (ปัจจุบัน: ${labelMap[scale]})`}
        className="tactile-press inline-flex min-h-12 min-w-12 items-center justify-center border border-[var(--color-border-subtle)] px-2.5 text-[0.875rem] font-medium text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-border-strong)]"
      >
        {labelMap[scale]}
      </button>
    );
  }

  const isDark = variant === "dark-bar";

  return (
    <div
      role="group"
      aria-label="ปรับขนาดตัวอักษร"
      className="inline-flex items-center gap-1"
    >
      <span
        className={`mr-1.5 text-[0.8125rem] font-normal tracking-[0.02em] antialiased ${
          isDark ? "text-[#E5E0D6]" : "text-[var(--color-text-secondary)]"
        }`}
      >
        ขนาดอักษร:
      </span>
      {SCALE_OPTIONS.map((option) => {
        const isActive = scale === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => setScale(option.value)}
            aria-pressed={isActive}
            aria-label={option.ariaLabel}
            className={`tactile-press inline-flex items-center justify-center text-[0.8125rem] transition-colors ${
              isDark
                ? "min-h-[34px] min-w-[34px] px-2"
                : "min-h-12 min-w-12 px-2.5 text-[0.9375rem]"
            } ${
              isDark
                ? isActive
                  ? "font-semibold text-white underline decoration-[1.5px] underline-offset-4"
                  : "text-[#D7D2C7] hover:text-white"
                : isActive
                  ? "font-semibold text-[var(--color-text-primary)] underline decoration-[1.5px] underline-offset-4"
                  : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
