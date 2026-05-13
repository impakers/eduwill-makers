"use client";

import { useEffect, useRef, useState } from "react";

export const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export const CHART_COLORS = {
  primary: "#4f46e5",
  primaryText: "#4338ca",
  secondary: "#818cf8",
  forecast: "#c7d2fe",
  forecastStroke: "#a5b4fc",
  forecastText: "#6366f1",
  historical: "#cbd5e1",
  muted: "#94a3b8",
  text: "#475569",
  textMeta: "#64748b",
  textStrong: "#0f172a",
  good: "#10b981",
  goodText: "#047857",
  goodSoft: "#a7f3d0",
  risk: "#e11d48",
  riskText: "#be123c",
  warn: "#f59e0b",
  warnText: "#d97706",
  trackBg: "#f1f5f9",
  sequentialIndigo: ["#4f46e5", "#818cf8", "#a5b4fc", "#c7d2fe", "#cbd5e1"],
} as const;

export function useAnimateInView<T extends Element>(): [
  React.RefObject<T | null>,
  boolean,
] {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setInView(true);
            io.disconnect();
            break;
          }
        }
      },
      { threshold: 0.25, rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, inView];
}
