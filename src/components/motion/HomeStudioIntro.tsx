"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const WORDMARK = "HOMDEE";

export function HomeStudioIntro() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [opening, setOpening] = useState(false);
  const [progress, setProgress] = useState(0);
  const timersRef = useRef<number[]>([]);
  const rafRef = useRef<number | null>(null);

  const clearAll = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const playIntro = useCallback(() => {
    clearAll();
    setVisible(true);
    setPlaying(false);
    setOpening(false);
    setProgress(0);

    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = window.requestAnimationFrame(() => {
        setPlaying(true);

        const start = performance.now();
        const duration = 880;
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          setProgress(Math.round(p * 100));
          if (p < 1) {
            rafRef.current = window.requestAnimationFrame(tick);
          } else {
            rafRef.current = null;
          }
        };
        rafRef.current = window.requestAnimationFrame(tick);
      });
    });

    timersRef.current.push(
      window.setTimeout(() => {
        setOpening(true);
      }, 1050)
    );

    timersRef.current.push(
      window.setTimeout(() => {
        setVisible(false);
        setOpening(false);
        setPlaying(false);
      }, 2150)
    );
  }, [clearAll]);

  useEffect(() => {
    setMounted(true);
    playIntro();
    return clearAll;
  }, [playIntro, clearAll]);

  if (!mounted) return null;

  return (
    <>
      {visible && (
        <div
          aria-hidden="true"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 260,
            pointerEvents: opening ? "none" : "auto",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "24px clamp(20px, 4vw, 48px)",
            backgroundColor: "#1C241E",
            color: "#FCFBF8",
            transform: opening ? "translate3d(0, -102%, 0)" : "translate3d(0, 0, 0)",
            transition: "transform 1.05s cubic-bezier(0.77, 0, 0.175, 1)",
            willChange: "transform",
          }}
        >
          {/* Top Telemetry Strip */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: "0.8125rem",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "rgba(242, 239, 233, 0.68)",
            }}
          >
            <span>Issue 01 · Botanical Journal</span>
            <span className="font-serif" style={{ color: "#D6A77A" }}>
              {String(progress).padStart(2, "0")}%
            </span>
          </div>

          {/* Center Monumental Split-Letter Wordmark */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "18px",
              textAlign: "center",
            }}
          >
            <div style={{ overflow: "hidden", padding: "6px 0" }}>
              <div
                className="font-serif"
                style={{
                  display: "inline-flex",
                  gap: "0.14em",
                  fontSize: "clamp(2.4rem, 7vw, 5.8rem)",
                  fontWeight: 400,
                  letterSpacing: "0.12em",
                  lineHeight: 1.05,
                  color: "#FCFBF8",
                }}
              >
                {[...WORDMARK].map((ch, idx) => (
                  <span
                    key={idx}
                    style={{
                      display: "inline-block",
                      opacity: playing ? 1 : 0,
                      transform: playing
                        ? "translate3d(0, 0, 0)"
                        : `translate3d(0, ${idx % 2 === 0 ? "115%" : "-115%"}, 0)`,
                      transition: `transform 0.78s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 45}ms, opacity 0.45s ease ${idx * 45}ms`,
                    }}
                  >
                    {ch}
                  </span>
                ))}
              </div>
            </div>

            <p
              className="font-serif"
              style={{
                fontSize: "clamp(1.1rem, 2vw, 1.45rem)",
                letterSpacing: "0.06em",
                color: "#E5DDD0",
                opacity: playing ? 1 : 0,
                transform: playing ? "translate3d(0, 0, 0)" : "translate3d(0, 14px, 0)",
                transition:
                  "opacity 0.7s ease 220ms, transform 0.75s cubic-bezier(0.22, 1, 0.36, 1) 220ms",
              }}
            >
              หอมดี มีเรื่องเล่า — บันทึกกลิ่นธรรมชาติและจังหวะอันสงบของบ้าน
            </p>
          </div>

          {/* Bottom Terracotta Gold Hairline Progress */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <div
              style={{
                width: "100%",
                height: "1.5px",
                backgroundColor: "rgba(242, 239, 233, 0.18)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: playing ? "100%" : "0%",
                  backgroundColor: "#C48A5A",
                  transition: "width 0.9s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "0.78rem",
                letterSpacing: "0.08em",
                color: "rgba(242, 239, 233, 0.56)",
              }}
            >
              <span>TOAST MAGAZINE × QUIET LUXURY</span>
              <span>BANGKOK · THAILAND</span>
            </div>
          </div>
        </div>
      )}

      {/* Subtle Floating Replay Trigger (Visible when curtain finishes) */}
      {!visible && (
        <button
          type="button"
          onClick={playIntro}
          aria-label="เล่นฉากเปิดหน้าเว็บซ้ำ"
          className="fixed bottom-20 right-4 z-30 inline-flex min-h-11 items-center gap-2 rounded-full border border-[#D6D0C4] bg-[#1C241E]/92 px-4 py-2 text-[0.8125rem] font-normal tracking-[0.03em] text-[#FCFBF8] shadow-[0_8px_24px_rgba(25,24,22,0.16)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1C241E] lg:bottom-6 lg:right-6"
        >
          <span aria-hidden="true">↻</span>
          <span>เล่นฉากเปิดซ้ำ</span>
        </button>
      )}
    </>
  );
}
