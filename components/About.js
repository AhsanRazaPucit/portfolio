import { about, profile } from "@/lib/data";
import { Icon } from "./Icons";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="section">
      <Reveal>
        <p className="eyebrow">
          <Icon name="spark" className="h-4 w-4" /> About me
        </p>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          A bit about <span className="text-gradient">who I am</span>
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-10 md:grid-cols-[1.4fr,1fr]">
        <Reveal delay={100} className="space-y-5 text-lg leading-relaxed text-white/65">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </Reveal>

        <Reveal delay={200}>
          <div className="glass rounded-3xl p-6">
            <h3 className="mb-4 font-mono text-sm uppercase tracking-widest text-white/50">
              What I bring
            </h3>
            <ul className="space-y-3">
              {about.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-white/80">
                  <span className="mt-1 grid h-5 w-5 flex-shrink-0 place-items-center rounded-full bg-gradient-to-br from-accent-violet to-accent-pink text-[10px] text-white">
                    ✓
                  </span>
                  {h}
                </li>
              ))}
            </ul>

            {profile.location && (
              <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-5 text-sm text-white/50">
                <Icon name="location" className="h-4 w-4 text-accent-violet" />
                {profile.location}
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
