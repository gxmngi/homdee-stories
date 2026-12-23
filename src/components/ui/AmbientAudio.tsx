"use client";

import { Volume2, VolumeX } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

interface AmbientAudioContextValue {
  playing: boolean;
  toggle: () => void;
}

const AmbientAudioContext = createContext<AmbientAudioContextValue | null>(null);

const STORAGE_KEY = "homdee:sound";
const TARGET_VOLUME = 0.25;
const FADE_IN_MS = 1200;
const FADE_OUT_MS = 450;

export function AmbientAudioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const fadeFrameRef = useRef<number | null>(null);
  const wanted = useRef(true);
  const pending = useRef(false);
  const cleanupUnlockRef = useRef<(() => void) | null>(null);
  const [playing, setPlaying] = useState(false);

  const cancelFade = useCallback(() => {
    if (fadeFrameRef.current !== null) {
      window.cancelAnimationFrame(fadeFrameRef.current);
      fadeFrameRef.current = null;
    }
  }, []);

  const removeUnlockListeners = useCallback(() => {
    if (cleanupUnlockRef.current) {
      cleanupUnlockRef.current();
      cleanupUnlockRef.current = null;
    }
  }, []);

  const rampVolume = useCallback(
    (
      audio: HTMLAudioElement,
      from: number,
      to: number,
      durationMs: number,
      onDone?: () => void
    ) => {
      cancelFade();
      const startTime = performance.now();
      try {
        audio.volume = from;
      } catch {
        // Ignore read-only volume (e.g. iOS Safari)
      }

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        const eased = (1 - Math.cos(Math.PI * progress)) / 2;
        try {
          audio.volume = Math.max(0, Math.min(1, from + (to - from) * eased));
        } catch {
          // Ignore read-only volume
        }

        if (progress < 1) {
          fadeFrameRef.current = window.requestAnimationFrame(step);
        } else {
          fadeFrameRef.current = null;
          onDone?.();
        }
      };

      fadeFrameRef.current = window.requestAnimationFrame(step);
    },
    [cancelFade]
  );

  const start = useCallback(async (): Promise<boolean> => {
    const audio = audioRef.current;
    if (!audio || document.hidden || !wanted.current) return false;

    if (!audio.paused) {
      rampVolume(audio, audio.volume, TARGET_VOLUME, FADE_IN_MS);
      return true;
    }

    if (pending.current) return false;
    cancelFade();
    pending.current = true;
    try {
      audio.volume = 0;
    } catch {
      // Ignore read-only volume (e.g. iOS Safari)
    }

    try {
      await audio.play();
      if (!wanted.current || document.hidden) {
        audio.pause();
        return false;
      }
      rampVolume(audio, audio.volume, TARGET_VOLUME, FADE_IN_MS);
      return true;
    } catch {
      // Autoplay was blocked; keep wanted.current true so first interaction can unlock it.
      return false;
    } finally {
      pending.current = false;
    }
  }, [cancelFade, rampVolume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    let active = true;
    try {
      if (localStorage.getItem(STORAGE_KEY) === "off") {
        wanted.current = false;
      } else {
        wanted.current = true;
      }
    } catch {
      wanted.current = true;
    }

    const attachUnlockListeners = () => {
      if (!active || !wanted.current || cleanupUnlockRef.current) return;

      const handleUnlock = (event: Event) => {
        if (event.target instanceof Element && event.target.closest(".sound-toggle")) {
          return;
        }
        if (!wanted.current) {
          removeUnlockListeners();
          return;
        }
        void start().then((started) => {
          if (started) {
            removeUnlockListeners();
          }
        });
      };

      const opts: AddEventListenerOptions = { capture: true, passive: true };
      window.addEventListener("click", handleUnlock, opts);
      window.addEventListener("touchend", handleUnlock, opts);
      window.addEventListener("keydown", handleUnlock, opts);
      cleanupUnlockRef.current = () => {
        window.removeEventListener("click", handleUnlock, opts);
        window.removeEventListener("touchend", handleUnlock, opts);
        window.removeEventListener("keydown", handleUnlock, opts);
      };
    };

    const handleVisibility = () => {
      if (document.hidden) {
        cancelFade();
        audio.pause();
      } else if (wanted.current) {
        void start().then((started) => {
          if (started) {
            removeUnlockListeners();
          } else {
            attachUnlockListeners();
          }
        });
      }
    };

    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY && event.newValue === "off") {
        wanted.current = false;
        removeUnlockListeners();
        cancelFade();
        audio.pause();
      }
    };

    if (wanted.current) {
      void start().then((started) => {
        if (!started && active && wanted.current) {
          attachUnlockListeners();
        }
      });
    }

    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("storage", handleStorage);
    return () => {
      active = false;
      removeUnlockListeners();
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("storage", handleStorage);
      cancelFade();
    };
  }, [cancelFade, removeUnlockListeners, start]);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const nextWanted = !playing;
    wanted.current = nextWanted;
    try {
      localStorage.setItem(STORAGE_KEY, nextWanted ? "on" : "off");
    } catch {
      // Ignore storage restrictions
    }

    if (nextWanted) {
      void start().then((started) => {
        if (started) {
          removeUnlockListeners();
        }
      });
      return;
    }

    removeUnlockListeners();
    setPlaying(false);
    rampVolume(audio, audio.volume, 0, FADE_OUT_MS, () => {
      audio.pause();
    });
  }, [playing, rampVolume, removeUnlockListeners, start]);

  return (
    <AmbientAudioContext.Provider value={{ playing, toggle }}>
      {children}
      <audio
        ref={audioRef}
        src="/audio/homdee-ambient.mp3"
        loop
        preload="auto"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setPlaying(false)}
        aria-hidden="true"
      />
    </AmbientAudioContext.Provider>
  );
}

export function useAmbientAudio() {
  const ctx = useContext(AmbientAudioContext);
  if (!ctx) {
    throw new Error("useAmbientAudio must be used within AmbientAudioProvider");
  }
  return ctx;
}

export function AmbientSoundButton({ variant = "icon" }: { variant?: "icon" | "menu" }) {
  const { playing, toggle } = useAmbientAudio();

  if (variant === "menu") {
    return (
      <button
        type="button"
        className="sound-toggle sound-toggle--menu"
        aria-pressed={playing}
        data-playing={playing ? "true" : "false"}
        onClick={toggle}
      >
        {playing ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}
        <span>{playing ? "กำลังเปิดเสียงบรรเลง · แตะเพื่อปิด" : "เปิดเสียงบรรเลงผ่อนคลาย"}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      className="sound-toggle"
      aria-pressed={playing}
      aria-label={playing ? "ปิดเสียงดนตรีบรรเลง" : "เปิดเสียงดนตรีบรรเลง"}
      title={playing ? "ปิดเสียงบรรเลง" : "เปิดเสียงบรรเลง · Gymnopédie No. 1"}
      data-playing={playing ? "true" : "false"}
      onClick={toggle}
    >
      {playing ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}
    </button>
  );
}
