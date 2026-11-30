import { heroTech } from "@/lib/data";

// Infinite horizontal ticker of technologies. Duplicated once for a seamless loop.
export default function Marquee() {
  const items = [...heroTech, "Microservices", "JWT", "REST", "Flyway", "Testcontainers", "MCP"];
  const row = [...items, ...items];

  return (
    <div className="marquee-mask relative w-full overflow-hidden py-2">
      <div className="marquee-track gap-4">
        {row.map((tech, i) => (
          <span
            key={i}
            className="flex items-center gap-4 whitespace-nowrap font-mono text-sm text-white/40"
          >
            {tech}
            <span className="text-accent-violet/60">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
