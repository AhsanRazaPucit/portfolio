import { projects } from "@/lib/data";
import { Icon } from "./Icons";
import Reveal from "./Reveal";

// Gradient placeholders used when a project has no real image yet.
const gradients = {
  "gradient-1": "linear-gradient(135deg, #7c3aed, #22d3ee)",
  "gradient-2": "linear-gradient(135deg, #ec4899, #f59e0b)",
  "gradient-3": "linear-gradient(135deg, #06b6d4, #3b82f6)",
  "gradient-4": "linear-gradient(135deg, #8b5cf6, #ec4899)",
  "gradient-5": "linear-gradient(135deg, #10b981, #06b6d4)",
};

function ProjectVisual({ project, tall }) {
  const bg = gradients[project.image] || gradients["gradient-1"];
  const startsWithSlash = typeof project.image === "string" && project.image.startsWith("/");

  return (
    <div
      className={`relative w-full overflow-hidden ${tall ? "h-56 md:h-full md:min-h-[260px]" : "h-44"}`}
      style={startsWithSlash ? undefined : { background: bg }}
    >
      {startsWithSlash ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={project.image} alt={project.title} className="h-full w-full object-cover" />
      ) : (
        <>
          <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.6),transparent_40%)]" />
          <div className="absolute inset-0 grid place-items-center">
            <span className="font-mono text-4xl font-bold text-white/90">
              {project.title.charAt(0)}
            </span>
          </div>
        </>
      )}
    </div>
  );
}

function ProjectLinks({ project }) {
  return (
    <div className="mt-5 flex items-center gap-3">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-white/80 transition-colors hover:text-accent-cyan"
        >
          <Icon name="external" className="h-4 w-4" /> Live demo
        </a>
      )}
      {project.codeUrl && (
        <a
          href={project.codeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-white/80 transition-colors hover:text-accent-cyan"
        >
          <Icon name="github" className="h-4 w-4" /> Code
        </a>
      )}
    </div>
  );
}

export default function Projects() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => p !== featured);

  return (
    <section id="projects" className="section">
      <Reveal>
        <p className="eyebrow">
          <Icon name="spark" className="h-4 w-4" /> Projects
        </p>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Things I&apos;ve <span className="text-gradient">built</span>
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-white/55">
          A selection of projects I&apos;m proud of. Each one taught me something new.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-6">
        {/* Featured project (wide) */}
        {featured && (
          <Reveal>
            <article className="glass group grid overflow-hidden rounded-3xl transition-all hover:border-accent-violet/30 md:grid-cols-2">
              <ProjectVisual project={featured} tall />
              <div className="flex flex-col justify-center p-7 md:p-9">
                <span className="mb-3 w-fit rounded-full bg-accent-violet/15 px-3 py-1 font-mono text-xs uppercase tracking-widest text-accent-violet">
                  Featured
                </span>
                <h3 className="text-2xl font-bold text-white">{featured.title}</h3>
                <p className="mt-3 leading-relaxed text-white/60">{featured.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {featured.tags.map((t) => (
                    <span key={t} className="chip text-xs">
                      {t}
                    </span>
                  ))}
                </div>
                <ProjectLinks project={featured} />
              </div>
            </article>
          </Reveal>
        )}

        {/* Grid of the rest */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((project, i) => (
            <Reveal key={project.title} delay={i * 80}>
              <article className="glass group flex h-full flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:border-accent-violet/30">
                <ProjectVisual project={project} />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold text-white">{project.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-white/55">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((t) => (
                      <span key={t} className="chip text-xs">
                        {t}
                      </span>
                    ))}
                  </div>
                  <ProjectLinks project={project} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
