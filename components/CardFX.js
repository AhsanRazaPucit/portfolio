"use client";

import { useEffect } from "react";

// Adds mouse-following glow + subtle 3D tilt to every .card on the page.
// Cards marked [data-flat] get the glow but no tilt (used for large banners).
export default function CardFX() {
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    const cards = Array.from(document.querySelectorAll(".card"));
    const MAX_TILT = 5; // degrees

    const cleanups = cards.map((card) => {
      const flat = card.hasAttribute("data-flat");

      const onMove = (e) => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        card.style.setProperty("--cx", `${x}px`);
        card.style.setProperty("--cy", `${y}px`);
        if (!flat) {
          const ry = ((x / r.width) - 0.5) * (MAX_TILT * 2);
          const rx = (0.5 - y / r.height) * (MAX_TILT * 2);
          card.style.setProperty("--rx", `${rx}deg`);
          card.style.setProperty("--ry", `${ry}deg`);
        }
      };

      const onLeave = () => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      };

      card.addEventListener("pointermove", onMove);
      card.addEventListener("pointerleave", onLeave);
      return () => {
        card.removeEventListener("pointermove", onMove);
        card.removeEventListener("pointerleave", onLeave);
      };
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
