import { education, languages } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="section">
      <p className="kicker">education</p>

      <div className="border-t border-line">
        {education.map((item) => (
          <div
            key={item.degree}
            className="row grid gap-2 border-b border-line px-1 py-5 md:grid-cols-[1fr,auto] md:items-baseline md:gap-8"
          >
            <div>
              <h3 className="font-display text-[17px] font-medium text-paper">{item.degree}</h3>
              {item.school && <p className="mt-0.5 text-[15px] text-paper-dim">{item.school}</p>}
            </div>
            <div className="flex items-center gap-4 md:justify-end">
              {item.period && (
                <span className="font-mono text-[13px] text-paper-faint">{item.period}</span>
              )}
              <span className="font-mono text-[12.5px] text-gold">{item.detail}</span>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-6 text-[15px] text-paper-dim">
        <span className="font-mono text-[12.5px] text-paper-faint">languages </span>
        {languages.join("  ·  ")}
      </p>
    </section>
  );
}
