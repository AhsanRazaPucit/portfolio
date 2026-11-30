import { projects } from "@/lib/data";
import { Icon } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const accents = {
  violet: { grad: "from-violet-500/30 to-fuchsia-500/10", dot: "bg-violet-400", text: "text-violet-300" },
  cyan: { grad: "from-cyan-500/30 to-blue-500/10", dot: "bg-cyan-400", text: "text-cyan-300" },
  pink: { grad: "from-pink-500/30 to-rose-500/10", dot: "bg-pink-400", text: "text-pink-300" },
  amber: { grad: "from-amber-500/30 to-orange-500/10", dot: "bg-amber-400", text: "text-amber-300" },
};

function Links({ project }) {
  return (
    <div className="mt-5 flex items-center gap-4">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-white/80 transition-colors hover:text-accent-cyan"
        >
          <Icon name="external" className="h-4 w-4" /> Live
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

function Banner({ project, tall }) {
  const a = accents[project.accent] || accents.violet;
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${a.grad} ${
        tall ? "min-h-[200px] md:h-full" : "h-32"
      }`}
    >
      <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.35),transparent_45%)]" />
      <span className="relative font-mono text-5xl font-bold text-white/85">
        {project.title.charAt(0)}
      </span>
    </div>
  );
}

export default function Projects() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => p !== featured);

  return (
    <section id="projects" className="section">
      <SectionHeading
        index="03"
        eyebrow="Projects"
        icon="spark"
        title="Things I've"
        highlight="built"
        subtitle="A selection of backend-heavy projects — from a secure digital wallet to a full marketplace platform."
      />

      <div className="mt-12 grid gap-6">
        {/* Featured */}
        {featured && (
          <Reveal>
            <article className="card grid overflow-hidden md:grid-cols-[0.9fr,1.1fr]">
              <Banner project={featured} tall />
              <div className="flex flex-col justify-center p-7 md:p-9">
                <span className="mb-3 w-fit rounded-full bg-accent-violet/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-accent-violet">
                  ★ Featured
                </span>
                <h3 className="text-2xl font-bold text-white">
                  {featured.title}{" "}
                  <span className="text-base font-normal text-white/40">— {featured.subtitle}</span>
                </h3>
                <p className="mt-3 leading-relaxed text-white/60">{featured.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {featured.tags.map((t) => (
                    <span key={t} className="chip text-xs">
                      {t}
                    </span>
                  ))}
                </div>
                <Links project={featured} />
              </div>
            </article>
          </Reveal>
        )}

        {/* Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {rest.map((project, i) => {
            const a = accents[project.accent] || accents.violet;
            return (
              <Reveal key={project.title} delay={i * 80}>
                <article className="card group flex h-full flex-col overflow-hidden">
                  <Banner project={project} />
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="flex items-center gap-2 text-lg font-bold text-white">
                      <span className={`h-2 w-2 rounded-full ${a.dot}`} />
                      {project.title}
                    </h3>
                    <p className={`mt-0.5 text-xs font-medium ${a.text}`}>{project.subtitle}</p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-white/55">
                      {project.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 5).map((t) => (
                        <span key={t} className="chip text-[11px]">
                          {t}
                        </span>
                      ))}
                    </div>
                    <Links project={project} />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
