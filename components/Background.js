// Fixed decorative background: gradient blobs + grid. Purely visual.
export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg" />

      {/* Gradient blobs */}
      <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-accent-violet/25 blur-[140px]" />
      <div className="absolute top-1/3 -left-40 h-[420px] w-[420px] rounded-full bg-accent-cyan/15 blur-[150px]" />
      <div className="absolute bottom-0 -right-40 h-[480px] w-[480px] rounded-full bg-accent-pink/15 blur-[150px]" />

      {/* Vignette to keep edges dark */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(7,7,12,0.85)_100%)]" />
    </div>
  );
}
