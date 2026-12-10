import { skillGroups } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <p className="kicker">what I work with</p>
      <h2 className="mb-10 max-w-2xl text-[clamp(1.6rem,3.5vw,2.4rem)] text-paper">
        A backend toolkit, kept sharp.
      </h2>

      <div className="border-t border-line">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="row grid gap-3 border-b border-line px-1 py-6 md:grid-cols-[220px,1fr] md:gap-8"
          >
            <h3 className="font-display text-[17px] font-medium text-paper">{group.title}</h3>
            <div className="flex flex-wrap gap-x-2 gap-y-2">
              {group.items.map((item) => (
                <span key={item} className="tag">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
