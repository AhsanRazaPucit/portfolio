import { projects } from "@/lib/data";
import { Icon } from "./Icons";
import Reveal from "./Reveal";

function Links({ project }) {
  return (
    <div className="mt-5 flex items-center gap-5">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="ulink inline-flex items-center gap-1.5 text-[14px] text-paper-dim hover:text-paper"
        >
          Live <Icon name="external" className="h-3.5 w-3.5" />
        </a>
      )}
      {project.codeUrl && (
        <a
          href={project.codeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="ulink inline-flex items-center gap-1.5 text-[14px] text-paper-dim hover:text-paper"
        >
          Code <Icon name="github" className="h-3.5 w-3.5" />
        </a>
      )}
    </div>
  );
}

function Card({ project, featured }) {
  return (
    <div className={`card group flex h-full flex-col p-7 ${featured ? "md:p-9" : ""}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3
            className={`font-display font-medium text-paper transition-colors duration-200 group-hover:text-accent ${
              featured ? "text-[clamp(1.5rem,2.6vw,2rem)]" : "text-[19px]"
            }`}
          >
            {project.title}
          </h3>
          <p className="mt-1 font-mono text-[12.5px] text-paper-faint">{project.subtitle}</p>
        </div>
        {project.featured && (
          <span className="mono rounded-full border border-accent/40 px-2 py-0.5 text-[11px] text-accent">
            featured
          </span>
        )}
      </div>

      <p
        className={`mt-4 flex-1 leading-relaxed text-paper-dim ${featured ? "text-[16px]" : "text-[15px]"}`}
      >
        {project.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>

      <Links project={project} />
    </div>
  );
}

export default function Projects() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => p !== featured);

  return (
    <section id="work" className="section">
      <Reveal>
        <p className="kicker">selected work</p>
        <h2 className="mb-10 max-w-2xl text-[clamp(1.6rem,3.5vw,2.4rem)] text-paper">
          A few things I&apos;ve built end to end.
        </h2>
      </Reveal>

      <div className="grid gap-5">
        {featured && (
          <Reveal>
            <Card project={featured} featured />
          </Reveal>
        )}
        <div className="grid gap-5 md:grid-cols-3">
          {rest.map((project, i) => (
            <Reveal key={project.title} delay={i * 70}>
              <Card project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
