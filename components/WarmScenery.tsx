export function WarmScenery() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#FAF7F2]"
    >
      {/* Upper warm sunlit amber haze */}
      <div
        style={{
          background:
            "radial-gradient(65% 55% at 50% 18%, rgba(226, 188, 146, 0.28) 0%, rgba(243, 226, 206, 0.14) 52%, transparent 100%)",
        }}
        className="animate-warm-sky absolute -inset-12"
      />

      {/* Lower warm sepia / horizon mist */}
      <div
        style={{
          background:
            "radial-gradient(75% 50% at 62% 88%, rgba(186, 142, 106, 0.17) 0%, rgba(235, 217, 198, 0.10) 55%, transparent 100%)",
          animationDelay: "-9s",
        }}
        className="animate-warm-sky absolute -inset-12"
      />

      {/* Whisper-thin horizon light band */}
      <div
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(168, 124, 92, 0.04) 48%, rgba(168, 124, 92, 0.08) 50%, transparent 54%)",
        }}
        className="absolute inset-0"
      />

      {/* Subtle archival paper grain */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.032]">
        <filter id="warm-paper-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#warm-paper-grain)" />
      </svg>
    </div>
  );
}