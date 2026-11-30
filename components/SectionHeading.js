import { Icon } from "./Icons";
import Reveal from "./Reveal";

// Standardized heading: eyebrow label + big title, with an index number watermark.
export default function SectionHeading({ index, eyebrow, icon, title, highlight, subtitle }) {
  return (
    <Reveal className="relative">
      {index && (
        <span className="pointer-events-none absolute -top-10 right-0 select-none font-mono text-7xl font-bold text-white/[0.03] md:text-8xl">
          {index}
        </span>
      )}
      <p className="eyebrow">
        {icon && <Icon name={icon} className="h-3.5 w-3.5" />} {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
        {title} {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>
      {subtitle && <p className="mt-4 max-w-2xl text-lg text-white/55">{subtitle}</p>}
    </Reveal>
  );
}
