import { heroTech } from "@/lib/data";

// Seamless infinite ticker of technologies. Duplicated once for the loop.
export default function Marquee() {
  const items = [...heroTech, "Microservices", "JWT", "Flyway", "Testcontainers", "MCP", "LLMs"];
  const row = [...items, ...items];

  return (
    <div className="marquee-mask relative w-full overflow-hidden">
      <div className="animate-marquee flex w-max items-center gap-6 whitespace-nowrap">
        {row.map((tech, i) => (
          <span key={i} className="flex items-center gap-6 font-mono text-[13px] text-paper-faint">
            {tech}
            <span className="text-accent/60">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
