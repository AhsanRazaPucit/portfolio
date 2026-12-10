"use client";

import { useEffect, useState } from "react";

// Types `text` out character by character with a blinking cursor. `prefix` is a
// static bit shown before typing (e.g. a terminal prompt). The full text is kept
// in the DOM for screen readers; the animated copy is aria-hidden.
export default function Typewriter({
  text,
  prefix = null,
  speed = 75,
  startDelay = 350,
  className = "",
  cursorClassName = "text-accent",
}) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(text.length);
      return;
    }
    let timers = [];
    const type = (i) => {
      setN(i);
      if (i < text.length) timers.push(setTimeout(() => type(i + 1), speed));
    };
    timers.push(setTimeout(() => type(0), startDelay));
    return () => timers.forEach(clearTimeout);
  }, [text, speed, startDelay]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {prefix}
        {text.slice(0, n)}
        <span className={`animate-blink ${cursorClassName}`}>▍</span>
      </span>
    </span>
  );
}
