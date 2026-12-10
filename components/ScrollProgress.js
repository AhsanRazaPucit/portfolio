"use client";

import { useEffect, useState } from "react";

// Thin gold bar at the very top that fills as you scroll.
export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
      setProgress(Math.min(1, Math.max(0, scrolled)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed inset-x-0 top-0 z-[70] h-px bg-transparent">
      <div
        className="h-full bg-accent"
        style={{ width: `${progress * 100}%`, transition: "width 120ms linear" }}
      />
    </div>
  );
}
