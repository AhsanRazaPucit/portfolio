import { education, languages } from "@/lib/data";
import { Icon } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function EduItem({ item, primary }) {
  return (
    <div className={`card ${primary ? "p-7 md:p-8" : "p-6"}`}>
      <div className="mb-3 flex items-center gap-3">
        <span
          className={`grid place-items-center rounded-xl bg-gradient-to-br from-accent-violet to-accent-pink text-white ${
            primary ? "h-11 w-11" : "h-9 w-9"
          }`}
        >
          <Icon name="graduation" className={primary ? "h-5 w-5" : "h-4 w-4"} />
        </span>
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/45">
          {primary ? "Degree" : "Certificate"}
        </span>
      </div>

      <h3 className={`font-bold text-white ${primary ? "text-xl" : "text-lg"}`}>{item.degree}</h3>
      {item.school && <p className="mt-1 text-accent-cyan">{item.school}</p>}

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/50">
        {item.period && <span className="font-mono text-accent-violet">{item.period}</span>}
        {item.location && (
          <span className="flex items-center gap-1.5">
            <Icon name="location" className="h-4 w-4" /> {item.location}
          </span>
        )}
        {item.detail && (
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs">
            {item.detail}
          </span>
        )}
      </div>
    </div>
  );
}

export default function Education() {
  return (
    <section id="education" className="section">
      <SectionHeading index="05" eyebrow="Background" icon="spark" title="Education &" highlight="more" />

      <div className="mt-12 grid gap-6 md:grid-cols-[1.5fr,1fr]">
        {/* Education list */}
        <div className="space-y-4">
          {education.map((item, i) => (
            <Reveal key={item.degree} delay={i * 90}>
              <EduItem item={item} primary={i === 0} />
            </Reveal>
          ))}
        </div>

        {/* Languages */}
        <Reveal delay={120}>
          <div className="card h-full p-7 md:p-8">
            <div className="mb-4 flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-accent-cyan to-blue-500 text-white">
                <Icon name="globe" className="h-5 w-5" />
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/45">
                Languages
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {languages.map((lang) => (
                <span key={lang} className="chip">
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
