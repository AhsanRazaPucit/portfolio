import { profile, socials } from "@/lib/data";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <Reveal>
        <div className="card relative overflow-hidden p-10 md:p-16">
          <div className="pointer-events-none absolute -top-24 left-1/4 h-64 w-64 rounded-full bg-accent/15 blur-[90px]" />

          <div className="relative">
            <p className="kicker">get in touch</p>

            <h2 className="max-w-3xl font-display text-[clamp(2rem,6vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.02em] text-paper">
              Let&apos;s build something solid.
            </h2>

            <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-paper-dim">
              Looking for a backend engineer, have a system to build, or just want to talk shop? My
              inbox is open.
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="ulink text-accent-grad mt-8 inline-block font-display text-[clamp(1.25rem,3vw,2rem)]"
            >
              {profile.email}
            </a>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-[14px]">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ulink text-paper-dim hover:text-paper"
                >
                  {s.label}
                </a>
              ))}
              <span className="font-mono text-[13px] text-paper-faint">{profile.phone}</span>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
