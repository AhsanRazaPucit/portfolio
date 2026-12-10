import { profile, socials, stats } from "@/lib/data";
import { Icon } from "./Icons";
import Marquee from "./Marquee";
import CountUp from "./CountUp";
import Terminal from "./Terminal";
import Magnetic from "./Magnetic";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen flex-col pb-10 pt-28">
      {/* Main content grows to center vertically */}
      <div className="wrap grid flex-1 items-center gap-12 md:grid-cols-[1.05fr,0.95fr] md:gap-14">
        <div>
          <p className="enter-1 mb-6 font-mono text-[13px] text-accent">software engineer · backend</p>

          <h1 className="enter-2 text-chrome font-display text-[clamp(2.75rem,9vw,5.75rem)] font-bold leading-[0.95] tracking-[-0.03em]">
            Ahsan
            <br />
            Raza
          </h1>

          <p className="enter-3 mt-7 max-w-md text-[18px] leading-relaxed text-paper-dim md:text-[19px]">
            I build the backend of financial systems — reliable Java &amp; Spring Boot services — and
            the AI agents that work alongside them.
          </p>

          <div className="enter-4 mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href="#work" className="btn btn-accent">
                See selected work
              </a>
            </Magnetic>
            {profile.resumeUrl && (
              <Magnetic>
                <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                  Download CV
                </a>
              </Magnetic>
            )}
          </div>

          <div className="enter-5 mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[14px]">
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

        <div className="md:animate-float">
          <Terminal />
        </div>
      </div>

      {/* Stats + marquee — in normal flow, no overlap */}
      <div className="wrap mt-14 shrink-0">
        <div className="grid grid-cols-2 gap-6 border-t border-line pt-6 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-display text-2xl font-medium text-paper">
                <CountUp value={s.value} />
              </div>
              <div className="mt-0.5 font-mono text-[12px] text-paper-faint">
                {s.label.toLowerCase()}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Marquee />
        </div>
      </div>
    </section>
  );
}
