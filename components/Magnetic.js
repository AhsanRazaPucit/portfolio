"use client";

import { useRef } from "react";

// Subtly pulls its child toward the cursor on hover (fine pointers only).
// Decorative — eased via CSS transition so it feels springy, not glued.
export default function Magnetic({ children, strength = 0.35, className = "" }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };

  const reset = () => {
    const el = ref.current;
    if (el) el.style.transform = "translate(0, 0)";
  };

  return (
    <span
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={`inline-block will-change-transform ${className}`}
      style={{ transition: "transform 250ms cubic-bezier(0.23,1,0.32,1)" }}
    >
      {children}
    </span>
  );
}
