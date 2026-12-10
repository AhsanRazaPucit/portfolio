import { skillGroups } from "@/lib/data";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <Reveal>
        <p className="kicker">what I work with</p>
        <h2 className="mb-10 max-w-2xl text-[clamp(1.6rem,3.5vw,2.4rem)] text-paper">
          A backend toolkit, kept sharp.
        </h2>
      </Reveal>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={i * 70}>
            <div className="card h-full p-6">
              <h3 className="mb-4 flex items-center gap-2.5 font-display text-[16px] font-medium text-paper">
                <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_rgba(95,214,228,0.8)]" />
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
