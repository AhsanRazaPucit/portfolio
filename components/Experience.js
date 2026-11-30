import { experience } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHeading index="04" eyebrow="Experience" icon="arrow" title="Where I've" highlight="worked" />

      <div className="relative mt-12 pl-8 md:pl-10">
        {/* Vertical line */}
        <div className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-accent-violet via-accent-pink/60 to-transparent md:left-[9px]" />

        <div className="space-y-8">
          {experience.map((job, i) => (
            <Reveal key={`${job.company}-${i}`} delay={i * 80}>
              <div className="relative">
                {/* Node */}
                <span className="absolute -left-8 top-6 grid h-4 w-4 place-items-center rounded-full bg-bg ring-4 ring-bg md:-left-10">
                  <span className="h-4 w-4 rounded-full bg-gradient-to-br from-accent-violet to-accent-pink" />
                </span>

                <div className="card p-6 md:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-bold text-white">{job.role}</h3>
                      <p className="mt-1 text-accent-cyan">
                        {job.company} <span className="text-white/35">·</span>{" "}
                        <span className="text-sm text-white/45">{job.domain}</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-accent-violet">
                        {job.period}
                      </span>
                      {job.note && <p className="mt-1 text-xs text-white/35">{job.note}</p>}
                    </div>
                  </div>

                  <ul className="mt-5 space-y-3">
                    {job.points.map((point, idx) => (
                      <li key={idx} className="flex gap-3 text-[15px] leading-relaxed text-white/65">
                        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent-violet" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
