import { experience } from "@/lib/data";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <Reveal>
        <p className="kicker">experience</p>
      </Reveal>

      <div className="space-y-5">
        {experience.map((job, i) => (
          <Reveal key={`${job.company}-${i}`} delay={i * 80}>
            <div className="card grid gap-5 p-7 md:grid-cols-[200px,1fr] md:gap-10 md:p-9">
              <div>
                <p className="font-mono text-[13px] text-accent">{job.period}</p>
                <p className="mt-1 font-mono text-[12.5px] text-paper-faint">{job.note}</p>
              </div>

              <div>
                <h3 className="font-display text-[clamp(1.3rem,2.4vw,1.7rem)] font-medium text-paper">
                  {job.role}
                  <span className="text-paper-faint"> · {job.company}</span>
                </h3>
                <p className="mt-1 text-[14px] text-paper-dim">{job.domain}</p>

                <ul className="mt-5 space-y-3.5">
                  {job.points.map((point, idx) => (
                    <li key={idx} className="flex gap-3 text-[16px] leading-relaxed text-paper-dim">
                      <span className="mt-2.5 h-1 w-1 flex-shrink-0 rounded-full bg-accent" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
