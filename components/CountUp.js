"use client";

import { useEffect, useRef, useState } from "react";

// Counts up from 0 to the leading number in `value` when scrolled into view,
// preserving any suffix (e.g. "2.5+" -> animates 0 → 2.5, keeps "+").
export default function CountUp({ value, duration = 1100 }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const match = String(value).match(/^([\d.]+)(.*)$/);
    if (!match) return; // non-numeric: leave as-is
    const target = parseFloat(match[1]);
    const suffix = match[2];
    const decimals = (match[1].split(".")[1] || "").length;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setDisplay(value);
      return;
    }

    const node = ref.current;
    if (!node) return;
    let raf = 0;
    let start = 0;

    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.unobserve(node);
        const step = (t) => {
          if (!start) start = t;
          const p = Math.min(1, (t - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3); // ease-out cubic
          setDisplay((target * eased).toFixed(decimals) + suffix);
          if (p < 1) raf = requestAnimationFrame(step);
          else setDisplay(value);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.6 }
    );
    io.observe(node);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  return <span ref={ref}>{display}</span>;
}
