import { education, languages } from "@/lib/data";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <section id="education" className="section">
      <Reveal>
        <p className="kicker">education</p>
      </Reveal>

      <div className="border-t border-line">
        {education.map((item, i) => (
          <Reveal key={item.degree} delay={i * 70}>
            <div className="row grid gap-2 border-b border-line px-1 py-5 md:grid-cols-[1fr,auto] md:items-baseline md:gap-8">
              <div>
                <h3 className="font-display text-[17px] font-medium text-paper">{item.degree}</h3>
                {item.school && <p className="mt-0.5 text-[15px] text-paper-dim">{item.school}</p>}
              </div>
              <div className="flex items-center gap-4 md:justify-end">
                {item.period && (
                  <span className="font-mono text-[13px] text-paper-faint">{item.period}</span>
                )}
                <span className="font-mono text-[12.5px] text-accent">{item.detail}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <p className="mt-6 text-[15px] text-paper-dim">
          <span className="font-mono text-[12.5px] text-paper-faint">languages </span>
          {languages.join("  ·  ")}
        </p>
      </Reveal>
    </section>
  );
}
