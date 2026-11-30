import { about, profile } from "@/lib/data";
import { Icon } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="section">
      <SectionHeading index="01" eyebrow="About me" icon="spark" title="A bit about" highlight="who I am" />

      <div className="mt-12 grid gap-8 md:grid-cols-[1.4fr,1fr]">
        <Reveal delay={100} className="space-y-5 text-lg leading-relaxed text-white/65">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </Reveal>

        <Reveal delay={200}>
          <div className="card h-full p-6">
            <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-white/45">
              What I bring
            </h3>
            <ul className="space-y-3">
              {about.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-white/80">
                  <span className="mt-0.5 grid h-5 w-5 flex-shrink-0 place-items-center rounded-full bg-gradient-to-br from-accent-violet to-accent-pink text-[10px] text-white">
                    ✓
                  </span>
                  <span className="text-[15px]">{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 space-y-2 border-t border-white/10 pt-5 text-sm text-white/50">
              <div className="flex items-center gap-2">
                <Icon name="location" className="h-4 w-4 text-accent-violet" /> {profile.location}
              </div>
              <div className="flex items-center gap-2">
                <Icon name="mail" className="h-4 w-4 text-accent-cyan" /> {profile.email}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
