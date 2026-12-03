"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const DURATION = 1200;

// Eased 0 → 1 value that replays on demand, whenever the tab becomes visible again,
// and when restored from the back/forward cache. Jumps straight to 1 for reduced motion.
export function useCountIn() {
  const [t, setT] = useState(0);
  const raf = useRef(0);
  const fallback = useRef<ReturnType<typeof setTimeout>>(undefined);

  const stop = useCallback(() => {
    cancelAnimationFrame(raf.current);
    clearTimeout(fallback.current);
    raf.current = 0;
  }, []);

  const replay = useCallback(() => {
    stop();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setT(1);
      return;
    }
    const start = performance.now();
    setT(0);
    const step = (now: number) => {
      const k = Math.min(1, Math.max(0, (now - start) / DURATION));
      setT(1 - Math.pow(1 - k, 3));
      raf.current = k < 1 ? requestAnimationFrame(step) : 0;
    };
    raf.current = requestAnimationFrame(step);
    // If frames are paused (hidden tab), never leave the page at zero.
    fallback.current = setTimeout(() => {
      stop();
      setT(1);
    }, DURATION + 400);
  }, [stop]);

  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === "visible") replay();
    };
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) replay();
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("pageshow", onPageShow);
    replay();
    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, [replay, stop]);

  return { t, replay };
}
