import { experience } from "@/lib/data";
import { Icon } from "./Icons";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <Reveal>
        <p className="eyebrow">
          <Icon name="arrow" className="h-4 w-4" /> Experience
        </p>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          My <span className="text-gradient">journey</span>
        </h2>
      </Reveal>

      <div className="relative mt-12">
        {/* Vertical line */}
        <div className="absolute left-[11px] top-2 h-full w-px bg-gradient-to-b from-accent-violet via-accent-pink to-transparent md:left-1/2" />

        <div className="space-y-10">
          {experience.map((job, i) => (
            <Reveal key={`${job.company}-${i}`} delay={i * 80}>
              <div
                className={`relative flex flex-col gap-4 md:flex-row md:items-center ${
                  i % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Dot */}
                <div className="absolute left-0 top-2 z-10 grid h-6 w-6 place-items-center rounded-full bg-bg ring-4 ring-bg md:left-1/2 md:-translate-x-1/2">
                  <span className="h-3 w-3 rounded-full bg-gradient-to-br from-accent-violet to-accent-pink" />
                </div>

                {/* Spacer for timeline alignment on desktop */}
                <div className="hidden md:block md:w-1/2" />

                {/* Card */}
                <div className="ml-10 md:ml-0 md:w-1/2 md:px-8">
                  <div className="glass rounded-2xl p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-bold text-white">{job.role}</h3>
                      <span className="font-mono text-xs text-accent-violet">{job.period}</span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-accent-cyan">{job.company}</p>
                    <p className="mt-3 text-sm leading-relaxed text-white/60">{job.description}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
