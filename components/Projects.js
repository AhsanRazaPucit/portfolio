import { projects } from "@/lib/data";
import { Icon } from "./Icons";

function ProjectRow({ project }) {
  return (
    <article className="row group border-b border-line py-9 px-1">
      <div className="grid gap-5 md:grid-cols-[1fr,auto] md:items-start md:gap-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <h3 className="font-display text-[clamp(1.4rem,2.6vw,1.9rem)] font-medium text-paper transition-colors duration-200 group-hover:text-gold">
              {project.title}
            </h3>
            {project.featured && (
              <span className="mono rounded-full border border-gold/40 px-2 py-0.5 text-[11px] text-gold">
                featured
              </span>
            )}
          </div>
          <p className="mt-1 font-mono text-[13px] text-paper-faint">{project.subtitle}</p>
          <p className="mt-4 text-[16px] leading-relaxed text-paper-dim">{project.description}</p>
        </div>

        <div className="flex gap-5 md:flex-col md:items-end md:text-right">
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
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="work" className="section">
      <p className="kicker">selected work</p>
      <h2 className="mb-6 max-w-2xl text-[clamp(1.6rem,3.5vw,2.4rem)] text-paper">
        A few things I&apos;ve built end to end.
      </h2>

      <div className="border-t border-line">
        {projects.map((project) => (
          <ProjectRow key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
