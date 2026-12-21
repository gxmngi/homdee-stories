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

const TARGET_VOLUME = 0.28;
const FADE_IN_MS = 1200;
const FADE_OUT_MS = 450;

export function AmbientAudioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const fadeFrameRef = useRef<number | null>(null);
  const enabledRef = useRef(true);
  const cleanupUnlockRef = useRef<(() => void) | null>(null);
  const [enabled, setEnabled] = useState(true);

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
      const start = performance.now();
      audio.volume = from;

      const step = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(1, elapsed / durationMs);
        const eased = 1 - Math.pow(1 - progress, 3);
        audio.volume = Math.max(0, Math.min(1, from + (to - from) * eased));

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

  const startPlayback = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !enabledRef.current) return Promise.resolve(false);

    cancelFade();
    if (audio.paused) {
      audio.volume = 0;
    }

    const startVol = audio.volume;
    return audio
      .play()
      .then(() => {
        if (!enabledRef.current) {
          audio.pause();
          return false;
        }
        rampVolume(audio, startVol, TARGET_VOLUME, FADE_IN_MS);
        return true;
      })
      .catch(() => false);
  }, [cancelFade, rampVolume]);

  useEffect(() => {
    let active = true;

    const attachUnlockListeners = () => {
      if (!active || !enabledRef.current || cleanupUnlockRef.current) return;

      const handleUnlock = (event: Event) => {
        if (event.target instanceof Element && event.target.closest(".sound-toggle")) {
          return;
        }
        removeUnlockListeners();
        if (enabledRef.current) {
          void startPlayback();
        }
      };

      window.addEventListener("pointerdown", handleUnlock, { capture: true });
      window.addEventListener("keydown", handleUnlock, { capture: true });
      cleanupUnlockRef.current = () => {
        window.removeEventListener("pointerdown", handleUnlock, { capture: true });
        window.removeEventListener("keydown", handleUnlock, { capture: true });
      };
    };

    void startPlayback().then((started) => {
      if (!started && active && enabledRef.current) {
        attachUnlockListeners();
      }
    });

    return () => {
      active = false;
      removeUnlockListeners();
      cancelFade();
    };
  }, [cancelFade, removeUnlockListeners, startPlayback]);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    removeUnlockListeners();

    if (enabledRef.current) {
      enabledRef.current = false;
      setEnabled(false);
      rampVolume(audio, audio.volume, 0, FADE_OUT_MS, () => {
        audio.pause();
      });
      return;
    }

    enabledRef.current = true;
    setEnabled(true);
    void startPlayback();
  }, [rampVolume, removeUnlockListeners, startPlayback]);

  return (
    <AmbientAudioContext.Provider value={{ playing: enabled, toggle }}>
      {children}
      <audio
        ref={audioRef}
        src="/audio/homdee-ambient.mp3"
        loop
        preload="auto"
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
