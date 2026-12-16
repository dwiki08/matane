/** Rotating radar sweep used as the brand mark. Pure CSS animation. */
export function RadarMark({ size = 34 }: { size?: number }) {
  return (
    <div
      className="relative shrink-0 overflow-hidden rounded-full border border-accent/40 bg-accent/5"
      style={{ width: size, height: size }}
      aria-hidden
    >
      <div className="absolute inset-[22%] rounded-full border border-accent/25" />
      <div className="absolute left-1/2 top-0 h-full w-px bg-accent/15" />
      <div className="absolute left-0 top-1/2 h-px w-full bg-accent/15" />
      <div
        className="animate-sweep absolute inset-0 rounded-full"
        style={{ background: 'conic-gradient(from 0deg, transparent 0deg, transparent 280deg, rgb(34 211 238 / 0.65) 360deg)' }}
      />
      <div className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_8px_2px_rgb(34_211_238)]" />
    </div>
  );
}
