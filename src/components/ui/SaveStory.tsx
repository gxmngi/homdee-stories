"use client";
import { useSyncExternalStore } from "react";
import { Bookmark } from "lucide-react";
const key = "homdee:stories";
function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener(key, update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener(key, update);
  };
}
let fallback: string | undefined;
function snapshot() {
  try {
    return fallback ?? localStorage.getItem(key) ?? "";
  } catch {
    return fallback ?? "";
  }
}
export function useSaved() {
  return useSyncExternalStore(subscribe, snapshot, () => "");
}
export function SaveStory({ slug, title }: { slug: string; title: string }) {
  const active = useSaved().split(",").includes(slug);
  function toggle() {
    const saved = new Set(snapshot().split(",").filter(Boolean));
    if (saved.has(slug)) saved.delete(slug);
    else saved.add(slug);
    const value = Array.from(saved).join(",");
    try {
      localStorage.setItem(key, value);
      fallback = undefined;
    } catch {
      fallback = value;
    }
    window.dispatchEvent(new Event(key));
  }
  return (
    <button className="btn save-story" onClick={toggle} aria-pressed={active}>
      <Bookmark size={17} fill={active ? "currentColor" : "none"} />
      {active ? "บันทึกแล้ว" : "เก็บไว้อ่าน"}
      <span className="sr-only"> เรื่อง {title}</span>
    </button>
  );
}
