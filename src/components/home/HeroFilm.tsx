"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { HERO_MEDIA } from "@/lib/hero";

function wantsStillFrame() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData =
    "connection" in navigator &&
    (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData ===
      true;
  return reduced || saveData;
}

/**
 * One still, optionally covered by a single clip.
 * The still is the LCP image. The clip is not preloaded in full.
 */
export function HeroFilm() {
  const { photo, videoSrc, videoWebm } = HERO_MEDIA;
  const videoRef = useRef<HTMLVideoElement>(null);
  const holdStill = useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia("(prefers-reduced-motion: reduce)");
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    wantsStillFrame,
    () => true,
  );
  const [paused, setPaused] = useState(true);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoSrc) return;

    if (holdStill) {
      video.pause();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) {
          video.pause();
          return;
        }
        void video.play().catch(() => {});
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [holdStill, videoSrc]);

  const togglePaused = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(
        () => setPaused(false),
        () => setPaused(true),
      );
    } else {
      video.pause();
      setPaused(true);
    }
  };

  const toggleMuted = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  return (
    <figure className="space-y-3">
      <div className="relative aspect-[3/2] max-h-[42svh] overflow-hidden bg-[var(--color-surface-deep)] sm:aspect-[4/3] sm:max-h-[72svh] lg:aspect-[5/4]">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          priority
          fetchPriority="high"
          sizes="(max-width: 1024px) 92vw, 720px"
          quality={65}
          className="object-cover"
          style={{ objectPosition: photo.objectPosition ?? "center" }}
        />
        {videoSrc ? (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: photo.objectPosition ?? "center" }}
            muted={muted}
            playsInline
            loop
            preload="metadata"
            poster={photo.src}
            aria-label={photo.alt}
            onPlay={() => setPaused(false)}
            onPause={() => setPaused(true)}
          >
            {videoWebm ? <source src={videoWebm} type="video/webm" /> : null}
            <source src={videoSrc} type="video/mp4" />
          </video>
        ) : null}
      </div>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 text-[0.9375rem] text-[var(--color-text-secondary)]">
        <span>
          {photo.caption}
          <span className="text-[var(--color-text-muted)]"> · ภาพ: {photo.credit}</span>
        </span>
        {videoSrc ? (
          <span className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePaused}
              aria-pressed={!paused}
              className="editorial-button min-h-12 px-4"
            >
              {paused ? "เล่น" : "หยุด"}
            </button>
            <button
              type="button"
              onClick={toggleMuted}
              aria-pressed={muted}
              className="editorial-button is-quiet min-h-12 px-4"
            >
              {muted ? "เปิดเสียง" : "ปิดเสียง"}
            </button>
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}
