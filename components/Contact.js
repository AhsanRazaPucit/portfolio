import { profile, socials } from "@/lib/data";
import { Icon } from "./Icons";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <Reveal>
        <div data-flat className="card relative overflow-hidden p-10 text-center md:p-16">
          {/* Glow accents */}
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-accent-violet/30 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 right-10 h-56 w-56 rounded-full bg-accent-pink/20 blur-[100px]" />

          <div className="relative">
            <p className="eyebrow justify-center">
              <Icon name="mail" className="h-3.5 w-3.5" /> Contact
            </p>
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-5xl">
              Let&apos;s build something <span className="text-gradient">great together</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-white/60">
              Looking for a backend engineer, have a project in mind, or just want to connect? My
              inbox is always open — I&apos;ll get back to you as soon as I can.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a href={`mailto:${profile.email}`} className="btn-primary">
                <Icon name="mail" className="h-4 w-4" /> {profile.email}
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

            {profile.phone && (
              <p className="mt-5 font-mono text-sm text-white/45">{profile.phone}</p>
            )}

            <div className="mt-8 flex items-center justify-center gap-3">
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
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
