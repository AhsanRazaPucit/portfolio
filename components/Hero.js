import { profile, socials, stats } from "@/lib/data";
import { Icon } from "./Icons";

function Prompt() {
  return <span className="text-paper-faint">ahsan@i2c ~ %</span>;
}

function Terminal() {
  return (
    <div className="enter-panel terminal rounded-xl font-mono text-[13px] leading-relaxed shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#2a2c30]" />
        <span className="h-3 w-3 rounded-full bg-[#2a2c30]" />
        <span className="h-3 w-3 rounded-full bg-[#2a2c30]" />
        <span className="ml-2 text-[12px] text-paper-faint">ahsan — zsh</span>
      </div>
      <div className="space-y-3 p-5">
        <div>
          <Prompt /> <span className="text-paper">whoami</span>
          <div className="mt-1">
            <span className="text-gold">→</span>{" "}
            <span className="text-paper">Software Engineer · Backend</span>
          </div>
        </div>
        <div>
          <Prompt /> <span className="text-paper">cat stack.txt</span>
          <div className="mt-1 text-paper-dim">java · spring boot · postgresql · redis</div>
          <div className="text-paper-dim">aws s3 · docker · microservices</div>
        </div>
        <div>
          <Prompt /> <span className="text-paper">curl /status</span>
          <div className="mt-1">
            <span className="text-ok">200 OK</span>{" "}
            <span className="text-paper-dim">· 2.5 yrs · fintech · building ai agents</span>
          </div>
        </div>
        <div className="flex items-center gap-2 pt-1">
          <span className="h-1.5 w-1.5 rounded-full bg-ok" />
          <span className="text-paper-dim">open to opportunities</span>
          <span className="animate-blink text-gold">▍</span>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center pt-24">
      <div className="wrap grid items-center gap-14 md:grid-cols-[1.05fr,0.95fr]">
        {/* Left */}
        <div>
          <p className="enter-1 mb-6 font-mono text-[13px] text-gold">software engineer · backend</p>

          <h1 className="enter-2 font-display text-[clamp(3rem,9vw,5.75rem)] font-bold leading-[0.95] tracking-[-0.03em] text-paper">
            Ahsan
            <br />
            Raza
          </h1>

          <p className="enter-3 mt-7 max-w-md text-[19px] leading-relaxed text-paper-dim">
            I build the backend of financial systems — reliable Java &amp; Spring Boot services — and
            the AI agents that work alongside them.
          </p>

          <div className="enter-4 mt-9 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn btn-gold">
              See selected work
            </a>
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-line"
              >
                Download CV
              </a>
            )}
          </div>

          <div className="enter-5 mt-9 flex items-center gap-6 text-[14px]">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="ulink inline-flex items-center gap-2 text-paper-dim hover:text-paper"
              >
                <Icon name={s.icon} className="h-4 w-4" />
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Right */}
        <div className="hidden md:block">
          <Terminal />
        </div>
      </div>

      {/* Meta strip pinned near the bottom of the hero */}
      <div className="absolute inset-x-0 bottom-8 hidden md:block">
        <div className="wrap flex items-center justify-between border-t border-line pt-5 font-mono text-[12.5px] text-paper-faint">
          {stats.map((s) => (
            <span key={s.label}>
              <span className="text-paper">{s.value}</span> {s.label.toLowerCase()}
            </span>
          ))}
          <span>{profile.location}</span>
        </div>
      </div>
    </section>
  );
}
