"use client";

import { useEffect } from "react";

// Mouse-following glow on every .card (sets --cx/--cy). Fine pointers only.
export default function CardFX() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const cards = Array.from(document.querySelectorAll(".card"));
    const cleanups = cards.map((card) => {
      const onMove = (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--cx", `${e.clientX - r.left}px`);
        card.style.setProperty("--cy", `${e.clientY - r.top}px`);
      };
      card.addEventListener("pointermove", onMove);
      return () => card.removeEventListener("pointermove", onMove);
    });
    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
