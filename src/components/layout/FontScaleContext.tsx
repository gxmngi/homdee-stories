"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type FontScale = "normal" | "large" | "xlarge";

interface FontScaleContextValue {
  scale: FontScale;
  setScale: (scale: FontScale) => void;
}

const STORAGE_KEY = "homdee:font-scale";
const VALID_SCALES: readonly FontScale[] = ["normal", "large", "xlarge"];

const FontScaleContext = createContext<FontScaleContextValue | undefined>(undefined);

export function FontScaleProvider({ children }: { children: ReactNode }) {
  const [scale, setScaleState] = useState<FontScale>("normal");

  // Hydrate saved font scale strictly on client after mount to avoid SSR hydration mismatch
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as FontScale | null;
      if (saved && VALID_SCALES.includes(saved)) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setScaleState(saved);
        document.documentElement.setAttribute("data-font-scale", saved);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const setScale = useCallback((nextScale: FontScale) => {
    setScaleState(nextScale);
    document.documentElement.setAttribute("data-font-scale", nextScale);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextScale);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  return (
    <FontScaleContext.Provider value={{ scale, setScale }}>
      {children}
    </FontScaleContext.Provider>
  );
}

export function useFontScale(): FontScaleContextValue {
  const ctx = useContext(FontScaleContext);
  if (!ctx) {
    throw new Error("useFontScale must be used within a FontScaleProvider");
  }
  return ctx;
}
