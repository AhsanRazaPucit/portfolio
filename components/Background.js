// Fixed decorative background: aurora blobs + grid + film grain. Purely visual.
export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-20 overflow-hidden">
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg" />

      {/* Aurora gradient blobs */}
      <div className="absolute -top-48 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-accent-violet/25 blur-[150px]" />
      <div className="absolute top-1/4 -left-40 h-[460px] w-[460px] rounded-full bg-accent-cyan/12 blur-[160px]" />
      <div className="absolute top-2/3 -right-40 h-[500px] w-[500px] rounded-full bg-accent-pink/14 blur-[160px]" />
      <div className="absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-indigo-600/10 blur-[150px]" />

      {/* Film grain */}
      <div className="grain absolute inset-0" />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(6,6,9,0.9)_100%)]" />
    </div>
  );
}
