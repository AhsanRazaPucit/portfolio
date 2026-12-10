"use client";

import { useEffect, useRef, useState } from "react";

// A terminal panel that auto-types its commands line by line, then settles with
// a blinking cursor. Starts when scrolled into view; instant on reduced-motion.
const STEPS = [
  {
    cmd: "whoami",
    out: (
      <div className="mt-1">
        <span className="text-accent">→</span>{" "}
        <span className="text-paper">Software Engineer · Backend</span>
      </div>
    ),
  },
  {
    cmd: "cat stack.txt",
    out: (
      <>
        <div className="mt-1 text-paper-dim">java · spring boot · postgresql · redis</div>
        <div className="text-paper-dim">aws s3 · docker · microservices</div>
      </>
    ),
  },
  {
    cmd: "curl /status",
    out: (
      <div className="mt-1">
        <span className="text-ok">200 OK</span>{" "}
        <span className="text-paper-dim">· 2.5 yrs · fintech · building ai agents</span>
      </div>
    ),
  },
];

function Line({ typedCmd, showCursor, out }) {
  return (
    <div>
      <div>
        <span className="text-paper-faint">ahsan@i2c ~ %</span>{" "}
        <span className="font-medium text-paper">{typedCmd}</span>
        {showCursor && <span className="animate-blink text-accent">▍</span>}
      </div>
      {out}
    </div>
  );
}

export default function Terminal() {
  const ref = useRef(null);
  const [done, setDone] = useState([]); // indices fully shown (cmd + out)
  const [cur, setCur] = useState(0);
  const [typed, setTyped] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setDone(STEPS.map((_, i) => i));
      setFinished(true);
      return;
    }

    let timers = [];
    const CHAR = 45;
    const AFTER_CMD = 320;
    const AFTER_OUT = 260;

    const start = (s, t) => {
      if (s >= STEPS.length) {
        setFinished(true);
        return;
      }
      const cmd = STEPS[s].cmd;
      if (t < cmd.length) {
        setCur(s);
        setTyped(t + 1);
        timers.push(setTimeout(() => start(s, t + 1), CHAR));
      } else {
        timers.push(
          setTimeout(() => {
            setDone((prev) => [...prev, s]);
            setCur(s + 1);
            setTyped(0);
            timers.push(setTimeout(() => start(s + 1, 0), AFTER_OUT));
          }, AFTER_CMD)
        );
      }
    };

    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.unobserve(node);
        timers.push(setTimeout(() => start(0, 0), 450));
      },
      { threshold: 0.4 }
    );
    io.observe(node);

    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="enter-panel terminal rounded-xl font-mono text-[13px] leading-relaxed shadow-2xl shadow-black/50"
    >
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#2a2c30]" />
        <span className="h-3 w-3 rounded-full bg-[#2a2c30]" />
        <span className="h-3 w-3 rounded-full bg-[#2a2c30]" />
        <span className="ml-2 text-[12px] text-paper-faint">ahsan — zsh</span>
      </div>

      <div className="min-h-[220px] space-y-3 p-5">
        {STEPS.map((step, i) => {
          if (done.includes(i)) {
            return <Line key={i} typedCmd={step.cmd} out={step.out} />;
          }
          if (i === cur && !finished) {
            return <Line key={i} typedCmd={step.cmd.slice(0, typed)} showCursor out={null} />;
          }
          return null;
        })}

        {finished && (
          <div className="flex items-center gap-2 pt-1">
            <span className="h-1.5 w-1.5 rounded-full bg-ok" />
            <span className="text-paper-dim">open to opportunities</span>
            <span className="animate-blink text-accent">▍</span>
          </div>
        )}
      </div>
    </div>
  );
}
