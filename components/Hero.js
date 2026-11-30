"use client";

import { useEffect, useState } from "react";
import { heroTech, profile, socials, stats } from "@/lib/data";
import { Icon } from "./Icons";
import Marquee from "./Marquee";

// Stylized, hand-coloured Spring Boot snippet — on-brand for a backend engineer.
function CodeWindow() {
  return (
    <div className="animate-float relative w-full max-w-md">
      {/* Glow ring */}
      <div className="animate-spin-slow absolute -inset-4 rounded-3xl bg-[conic-gradient(from_0deg,#8b5cf6,#22d3ee,#ec4899,#8b5cf6)] opacity-40 blur-2xl" />

      <div className="glass relative overflow-hidden rounded-2xl shadow-2xl">
        {/* Title bar */}
        <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 font-mono text-xs text-white/40">EngineerController.java</span>
        </div>

        {/* Code body */}
        <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed">
          <code>
            <span className="text-accent-pink">@RestController</span>
            {"\n"}
            <span className="text-accent-pink">@RequestMapping</span>
            <span className="text-white/60">(</span>
            <span className="text-emerald-300">&quot;/api/engineer&quot;</span>
            <span className="text-white/60">)</span>
            {"\n"}
            <span className="text-accent-violet">class</span>{" "}
            <span className="text-accent-cyan">AhsanRaza</span>{" "}
            <span className="text-white/60">{"{"}</span>
            {"\n\n  "}
            <span className="text-accent-pink">@GetMapping</span>
            <span className="text-white/60">(</span>
            <span className="text-emerald-300">&quot;/profile&quot;</span>
            <span className="text-white/60">)</span>
            {"\n  "}
            <span className="text-accent-cyan">Profile</span>{" "}
            <span className="text-yellow-200">whoAmI</span>
            <span className="text-white/60">() {"{"}</span>
            {"\n    "}
            <span className="text-accent-violet">return</span>{" "}
            <span className="text-accent-cyan">Profile</span>
            <span className="text-white/60">.</span>
            <span className="text-yellow-200">builder</span>
            <span className="text-white/60">()</span>
            {"\n      ."}
            <span className="text-yellow-200">role</span>
            <span className="text-white/60">(</span>
            <span className="text-emerald-300">&quot;Software Engineer&quot;</span>
            <span className="text-white/60">)</span>
            {"\n      ."}
            <span className="text-yellow-200">stack</span>
            <span className="text-white/60">(</span>
            <span className="text-emerald-300">&quot;Java · Spring Boot&quot;</span>
            <span className="text-white/60">)</span>
            {"\n      ."}
            <span className="text-yellow-200">at</span>
            <span className="text-white/60">(</span>
            <span className="text-emerald-300">&quot;i2c — FinTech&quot;</span>
            <span className="text-white/60">)</span>
            {"\n      ."}
            <span className="text-yellow-200">since</span>
            <span className="text-white/60">(</span>
            <span className="text-orange-300">2024</span>
            <span className="text-white/60">)</span>
            {"\n      ."}
            <span className="text-yellow-200">loves</span>
            <span className="text-white/60">(</span>
            <span className="text-emerald-300">&quot;clean, scalable systems&quot;</span>
            <span className="text-white/60">)</span>
            {"\n      ."}
            <span className="text-yellow-200">build</span>
            <span className="text-white/60">();</span>
            {"\n  "}
            <span className="text-white/60">{"}"}</span>
            {"\n"}
            <span className="text-white/60">{"}"}</span>
            <span className="animate-pulse text-accent-violet">▍</span>
          </code>
        </pre>
      </div>
    </div>
  );
}

export default function Hero() {
  const [index, setIndex] = useState(0);
  const taglines = profile.taglines?.length ? profile.taglines : [profile.role];

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % taglines.length), 2600);
    return () => clearInterval(id);
  }, [taglines.length]);

  return (
    <section id="top" className="relative flex min-h-screen flex-col justify-center pt-28">
      <div className="section flex flex-col gap-16 py-0 md:py-0">
        <div className="grid w-full items-center gap-14 md:grid-cols-[1.15fr,0.85fr]">
          {/* Left: text */}
          <div className="text-center md:text-left">
            <div className="animate-fade-up chip mb-6 gap-2" style={{ animationDelay: "0.05s" }}>
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to new opportunities
            </div>

            <h1
              className="animate-fade-up text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl md:text-[3.75rem]"
              style={{ animationDelay: "0.15s" }}
            >
              <span className="text-white/90">Hi, I&apos;m</span>{" "}
              <span className="text-gradient">{profile.name}</span>
              <br />
              <span className="mt-2 inline-flex min-h-[1.15em] items-center text-3xl sm:text-4xl md:text-5xl">
                <span key={index} className="text-gradient-soft animate-fade-up">
                  {taglines[index]}
                </span>
              </span>
            </h1>

            <p
              className="animate-fade-up mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/60 md:mx-0"
              style={{ animationDelay: "0.25s" }}
            >
              {profile.summary}
            </p>

            <div
              className="animate-fade-up mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start"
              style={{ animationDelay: "0.35s" }}
            >
              <a href="#projects" className="btn-primary">
                View my work <Icon name="arrow" className="h-4 w-4" />
              </a>
              {profile.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                >
                  <Icon name="download" className="h-4 w-4" /> Download CV
                </a>
              )}
            </div>

            {/* Socials */}
            <div
              className="animate-fade-up mt-8 flex items-center justify-center gap-3 md:justify-start"
              style={{ animationDelay: "0.45s" }}
            >
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 transition-all hover:-translate-y-1 hover:border-accent-violet/50 hover:text-white"
                >
                  <Icon name={s.icon} />
                </a>
              ))}
              <span className="ml-1 hidden font-mono text-xs text-white/35 sm:inline">
                {profile.location}
              </span>
            </div>
          </div>

          {/* Right: code window */}
          <div className="flex justify-center md:justify-end">
            <CodeWindow />
          </div>
        </div>

        {/* Stats + marquee */}
        <div className="animate-fade-up space-y-10" style={{ animationDelay: "0.55s" }}>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl p-5 text-center">
                <div className="text-3xl font-bold text-gradient">{s.value}</div>
                <div className="mt-1 text-sm text-white/50">{s.label}</div>
              </div>
            ))}
          </div>
          <Marquee />
        </div>
      </div>
    </section>
  );
}
