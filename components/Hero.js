"use client";

import { useEffect, useState } from "react";
import { profile, socials, stats } from "@/lib/data";
import { Icon } from "./Icons";

export default function Hero() {
  const [index, setIndex] = useState(0);
  const taglines = profile.taglines?.length ? profile.taglines : [profile.role];

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % taglines.length);
    }, 2600);
    return () => clearInterval(id);
  }, [taglines.length]);

  return (
    <section id="top" className="relative flex min-h-screen items-center pt-28">
      <div className="section flex flex-col items-center gap-12 py-0 md:py-0">
        <div className="grid w-full items-center gap-12 md:grid-cols-[1.2fr,0.8fr]">
          {/* Left: text */}
          <div className="text-center md:text-left">
            <div className="animate-fade-up chip mb-6" style={{ animationDelay: "0.05s" }}>
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
              </span>
              Available for opportunities
            </div>

            <h1
              className="animate-fade-up text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl"
              style={{ animationDelay: "0.15s" }}
            >
              Hi, I&apos;m <span className="text-gradient">{profile.name}</span>.
              <br />
              <span className="inline-flex min-h-[1.2em] items-center">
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
                View my work
                <Icon name="arrow" className="h-4 w-4" />
              </a>
              {profile.resumeUrl ? (
                <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  <Icon name="download" className="h-4 w-4" />
                  Resume
                </a>
              ) : (
                <a href="#contact" className="btn-ghost">
                  Get in touch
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
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-all hover:-translate-y-1 hover:border-accent-violet/50 hover:text-white"
                >
                  <Icon name={s.icon} />
                </a>
              ))}
            </div>
          </div>

          {/* Right: avatar orb */}
          <div className="flex justify-center md:justify-end">
            <div className="animate-float relative">
              {/* Rotating gradient ring */}
              <div className="animate-spin-slow absolute -inset-6 rounded-full bg-[conic-gradient(from_0deg,#7c3aed,#22d3ee,#ec4899,#7c3aed)] opacity-60 blur-xl" />
              <div className="relative grid h-56 w-56 place-items-center overflow-hidden rounded-full border border-white/10 bg-bg-card shadow-2xl sm:h-64 sm:w-64">
                {profile.photoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={profile.photoUrl}
                    alt={profile.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="text-7xl font-bold text-gradient">{profile.initials}</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div
          className="animate-fade-up grid w-full grid-cols-2 gap-4 sm:grid-cols-4"
          style={{ animationDelay: "0.55s" }}
        >
          {stats.map((s) => (
            <div key={s.label} className="glass rounded-2xl p-5 text-center">
              <div className="text-3xl font-bold text-gradient">{s.value}</div>
              <div className="mt-1 text-sm text-white/50">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
