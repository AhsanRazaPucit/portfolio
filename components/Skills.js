import { skillGroups } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeading
        index="02"
        eyebrow="Skills"
        icon="code"
        title="My"
        highlight="toolbox"
        subtitle="The technologies I use to design, build, secure, and ship backend systems — plus the AI tooling I build with."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={i * 70}>
            <div className="card h-full p-6">
              <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-white">
                <span className="h-2 w-2 rounded-full bg-gradient-to-r from-accent-violet to-accent-pink" />
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="chip text-[13px]">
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
