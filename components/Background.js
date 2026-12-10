// Elite noir backdrop: drifting cool aurora glows + faint grid + grain + vignette.
export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Drifting aurora glows (cool tones only) */}
      <div className="animate-aura-1 absolute -top-40 left-1/4 h-[560px] w-[560px] rounded-full bg-aura-cyan/[0.12] blur-[150px]" />
      <div className="animate-aura-2 absolute top-1/3 right-0 h-[520px] w-[520px] rounded-full bg-aura-steel/[0.1] blur-[160px]" />
      <div className="animate-aura-1 absolute bottom-0 left-1/3 h-[480px] w-[480px] rounded-full bg-accent/[0.06] blur-[150px]" />

      {/* Faint grid, masked to the top */}
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(243,244,246,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(243,244,246,0.03) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          WebkitMaskImage: "radial-gradient(ellipse 90% 60% at 50% 0%, #000 35%, transparent 100%)",
          maskImage: "radial-gradient(ellipse 90% 60% at 50% 0%, #000 35%, transparent 100%)",
        }}
      />

      {/* Grain */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Vignette for contrast */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(6,6,8,0.9)_100%)]" />
    </div>
  );
}
