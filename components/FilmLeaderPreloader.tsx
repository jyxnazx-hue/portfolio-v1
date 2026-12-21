import React, { useEffect, useState } from "react";

interface FilmLeaderPreloaderProps {
  onComplete: () => void;
}

const STORAGE_KEY = "jyothsna_preloader_seen_v1";

export function FilmLeaderPreloader({ onComplete }: FilmLeaderPreloaderProps) {
  const [phase, setPhase] = useState<"gels" | "gate" | "reveal" | "done">("gels");

  const finish = () => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage restrictions
    }
    setPhase("done");
    onComplete();
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }

    const t1 = window.setTimeout(() => setPhase("gate"), 360);
    const t2 = window.setTimeout(() => setPhase("reveal"), 980);
    const t3 = window.setTimeout(() => finish(), 1480);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === " " || e.key === "Enter") {
        finish();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      role="dialog"
      aria-label="Opening sequence"
      onClick={finish}
      className={`fixed inset-0 z-[100] overflow-hidden select-none transition-opacity duration-500 ease-out ${
        phase === "reveal" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{ backgroundColor: "#141216" }}
    >
      {/* Overlapping Chromatic Gels */}
      <div
        aria-hidden="true"
        className="absolute -left-24 -top-24 h-[68vh] w-[62vw] rounded-full blur-[95px] mix-blend-screen transition-transform duration-700 ease-out"
        style={{
          background:
            "radial-gradient(circle, rgba(56, 97, 168, 0.72) 0%, rgba(56, 97, 168, 0) 72%)",
          transform:
            phase === "gels"
              ? "translate3d(0, 0, 0) scale(1.06)"
              : "translate3d(6%, 4%, 0) scale(1.18)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute right-[-10%] top-[8%] h-[62vh] w-[58vw] rounded-full blur-[105px] mix-blend-screen transition-transform duration-700 ease-out"
        style={{
          background:
            "radial-gradient(circle, rgba(186, 86, 56, 0.65) 0%, rgba(186, 86, 56, 0) 74%)",
          transform:
            phase === "gels"
              ? "translate3d(4%, -2%, 0) scale(1.02)"
              : "translate3d(-5%, 3%, 0) scale(1.14)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[-18%] left-[22%] h-[56vh] w-[64vw] rounded-full blur-[90px] mix-blend-screen transition-transform duration-700 ease-out"
        style={{
          background:
            "radial-gradient(circle, rgba(196, 152, 74, 0.56) 0%, rgba(196, 152, 74, 0) 72%)",
          transform:
            phase === "gels"
              ? "translate3d(0, 6%, 0) scale(1)"
              : "translate3d(0, -4%, 0) scale(1.12)",
        }}
      />

      {/* Film Grain + Subtle Halation Vignette */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.16] mix-blend-overlay"
      >
        <filter id="film-leader-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#film-leader-grain)" />
      </svg>

      {/* Hairline Registration Frame & Poetic Caption */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6">
        <div
          className={`relative w-full max-w-[540px] aspect-[16/10] border transition-all duration-500 ease-out flex items-center justify-center ${
            phase === "gels"
              ? "border-[#FAF9F6]/20 scale-[0.97] opacity-60"
              : "border-[#FAF9F6]/45 scale-100 opacity-100"
          }`}
          style={{
            boxShadow:
              "inset 0 0 60px rgba(20, 18, 22, 0.45), 0 0 0 1px rgba(196, 152, 74, 0.14)",
          }}
        >
          <span className="absolute top-2.5 left-3 text-[11px] italic font-serif tracking-wide text-[#FAF9F6]/65">
            reel 01 · leader
          </span>
          <span className="absolute top-2.5 right-3 text-[11px] italic font-serif text-[#FAF9F6]/55 tabular-nums">
            24fps
          </span>
          <span className="absolute bottom-2.5 left-3 text-[10px] text-[#FAF9F6]/45">
            ⌜
          </span>
          <span className="absolute bottom-2.5 right-3 text-[10px] text-[#FAF9F6]/45">
            ⌟
          </span>

          <p
            className={`px-6 text-center font-serif italic text-[19px] md:text-[22px] text-[#FAF9F6]/92 transition-all duration-500 ${
              phase === "gels"
                ? "opacity-0 translate-y-2"
                : "opacity-100 translate-y-0"
            }`}
          >
            some systems begin as a question.
          </p>
        </div>
      </div>

      {/* Quiet Skip Cue */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          finish();
        }}
        className="absolute bottom-6 right-7 z-20 font-serif italic text-[12.5px] text-[#FAF9F6]/65 hover:text-[#FAF9F6] transition-colors"
      >
        skip →
      </button>
    </div>
  );
}