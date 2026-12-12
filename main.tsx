import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import "./styles/main.css";
import { CustomCursor } from "./components/CustomCursor";
import { AsciiBackground } from "./components/AsciiBackground";
import { LeafMark } from "./components/LeafMark";

const FRAMES = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];

interface InkDrop {
  id: number;
  x: number;
  y: number;
}

function AsciiLoader() {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setFrame((prev) => (prev + 1) % FRAMES.length);
    }, 90);
    return () => clearInterval(id);
  }, []);

  return (
    <span aria-hidden="true" className="inline-block w-3 text-[#6E4A34]/80">
      {FRAMES[frame]}
    </span>
  );
}

function App() {
  const [inkDrops, setInkDrops] = useState<InkDrop[]>([]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("h1, p, a, button, [data-cursor='link'], header")) {
      return;
    }

    const id = Date.now() + Math.random();
    setInkDrops((prev) => [...prev, { id, x: e.clientX, y: e.clientY }]);

    window.setTimeout(() => {
      setInkDrops((prev) => prev.filter((drop) => drop.id !== id));
    }, 1450);
  };

  return (
    <>
      <CustomCursor />
      <AsciiBackground />

      {/* Poetic sepia ink-drop layer on empty clicks */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
      >
        {inkDrops.map((drop) => (
          <span
            key={drop.id}
            style={{ left: drop.x, top: drop.y }}
            className="animate-ink-drop absolute flex items-center justify-center"
          >
            <span className="h-5 w-5 rounded-full border border-[#6E4A34]/25 flex items-center justify-center">
              <span className="h-1 w-1 rounded-full bg-[#4E342E]/75" />
            </span>
          </span>
        ))}
      </div>

      <main
        onClick={handleCanvasClick}
        className="relative z-10 min-h-screen bg-[#FAF9F7]/65 text-[#1C1917] flex flex-col items-center justify-between px-6 py-10 md:py-12 font-sans font-medium antialiased select-text"
      >
        {/* Top poetic signature mark */}
        <header className="flex items-center justify-center">
          <LeafMark />
        </header>

        {/* Centered identity & positioning */}
        <section className="max-w-md text-center space-y-4">
          <div className="space-y-2">
            <h1 className="text-[19px] font-medium tracking-tight text-[#1C1917]">
              Jyothsna
            </h1>
            <p className="text-[15.5px] font-medium leading-relaxed text-[#57534E]">
              Designing and building the next layer of Human-AI interaction—with
              friction, agency, and craft at the center.
            </p>
          </div>

          <div className="pt-1 flex items-center justify-center font-mono text-[12px] font-medium tracking-wide text-[#78716C]">
            <span className="inline-flex items-center gap-1.5">
              <AsciiLoader />
              <span>building in progress</span>
            </span>
          </div>
        </section>

        {/* Footer social placeholders */}
        <footer className="flex items-center justify-center gap-3 font-mono text-[12px] font-medium tracking-wide text-[#A8A29E]">
          <span
            data-cursor="link"
            data-glyph="↗"
            className="px-1.5 py-1 hover:text-[#4E342E] transition-colors duration-200"
          >
            GITHUB
          </span>
          <span className="text-[#D6D3D1]">·</span>
          <span
            data-cursor="link"
            data-glyph="↗"
            className="px-1.5 py-1 hover:text-[#4E342E] transition-colors duration-200"
          >
            X
          </span>
          <span className="text-[#D6D3D1]">·</span>
          <span
            data-cursor="link"
            data-glyph="@"
            className="px-1.5 py-1 hover:text-[#4E342E] transition-colors duration-200"
          >
            EMAIL
          </span>
        </footer>
      </main>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);