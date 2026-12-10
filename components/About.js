import { about, profile } from "@/lib/data";
import Reveal from "./Reveal";

const facts = [
  { k: "Role", v: "Software Engineer" },
  { k: "Company", v: "i2c · Financial Technology" },
  { k: "Focus", v: "Java · Spring Boot · Microservices" },
  { k: "Also", v: "AI agents · MCP servers · LLMs" },
  { k: "Based in", v: profile.location },
];

export default function About() {
  return (
    <section id="about" className="section">
      <Reveal>
        <p className="kicker">about</p>
      </Reveal>

      <div className="grid gap-12 md:grid-cols-[1.35fr,1fr] md:gap-16">
        <Reveal delay={60} className="space-y-5 text-[18px] leading-relaxed text-paper-dim">
          {about.paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? "text-paper" : ""}>
              {p}
            </p>
          ))}
        </Reveal>

        <Reveal delay={140}>
          <dl className="card self-start p-6">
            {facts.map((f, i) => (
              <div
                key={f.k}
                className={`flex items-baseline justify-between gap-6 py-3 ${
                  i > 0 ? "border-t border-line" : ""
                }`}
              >
                <dt className="font-mono text-[12.5px] text-paper-faint">{f.k}</dt>
                <dd className="text-right text-[15px] text-paper">{f.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
