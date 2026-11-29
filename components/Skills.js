import { skillGroups } from "@/lib/data";
import { Icon } from "./Icons";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <Reveal>
        <p className="eyebrow">
          <Icon name="code" className="h-4 w-4" /> Skills
        </p>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Tools I <span className="text-gradient">work with</span>
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-white/55">
          A snapshot of the technologies I use to design, build, and ship products.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={i * 80}>
            <div className="glass group h-full rounded-3xl p-6 transition-colors hover:border-accent-violet/30">
              <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
                <span className="h-2 w-2 rounded-full bg-gradient-to-r from-accent-violet to-accent-pink" />
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="chip transition-all hover:-translate-y-0.5 hover:border-accent-violet/50 hover:text-white"
                  >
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
