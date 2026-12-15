import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import "./styles/main.css";
import { CustomCursor } from "./components/CustomCursor";
import { WarmScenery } from "./components/WarmScenery";
import { AsciiBackground } from "./components/AsciiBackground";
import { LeafMark } from "./components/LeafMark";

const FRAMES = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];

interface StarNode {
  id: number;
  x: number;
  y: number;
  createdAt: number;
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
  const [nodes, setNodes] = useState<StarNode[]>([]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("h1, p, a, button, footer, header")) {
      return;
    }

    const now = Date.now();
    const id = now + Math.random();
    const newNode: StarNode = { id, x: e.clientX, y: e.clientY, createdAt: now };

    setNodes((prev) => [...prev.slice(-7), newNode]);

    window.setTimeout(() => {
      setNodes((prev) => prev.filter((n) => n.id !== id));
    }, 2400);
  };

  return (
    <>
      <Analytics />
      <CustomCursor />
      <WarmScenery />
      <div className="opacity-65">
        <AsciiBackground />
      </div>

      {/* Fleeting constellation thread layer */}
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-20 h-full w-full"
      >
        {nodes.map((node, i) => {
          const prev = i > 0 ? nodes[i - 1] : null;
          const isLinked = prev && node.createdAt - prev.createdAt < 2400;

          return (
            <g key={node.id} className="transition-opacity duration-700">
              {isLinked && prev && (
                <line
                  x1={prev.x}
                  y1={prev.y}
                  x2={node.x}
                  y2={node.y}
                  stroke="rgba(110, 74, 52, 0.28)"
                  strokeWidth="0.75"
                  strokeDasharray="2 2"
                />
              )}
              <circle
                cx={node.x}
                cy={node.y}
                r="1.6"
                fill="rgba(78, 52, 46, 0.72)"
              />
            </g>
          );
        })}
      </svg>

      <main
        onClick={handleCanvasClick}
        className="relative z-10 min-h-screen text-[#1C1917] flex flex-col items-center justify-between px-6 py-10 md:py-12 font-sans antialiased select-text"
      >
        {/* Top poetic star/flower mark */}
        <header className="flex items-center justify-center">
          <LeafMark />
        </header>

        {/* Centered identity & positioning */}
        <section className="max-w-md text-center space-y-4">
          <div className="space-y-2.5">
            <h1 className="text-[19px] tracking-tight text-[#1C1917]">
              Jyothsna
            </h1>
            <p className="text-[15px] leading-relaxed text-[#57534E]">
              Designing and building the next layer of Human-AI interaction—with
              friction, agency, and craft at the center.
            </p>
          </div>

          <div className="pt-1 flex items-center justify-center text-[11.5px] tracking-wider uppercase text-[#78716C] tabular-nums">
            <span className="inline-flex items-center gap-1.5">
              <AsciiLoader />
              <span>building in progress</span>
            </span>
          </div>
        </section>

        {/* Footer social placeholders with corner brackets */}
        <footer className="flex items-center justify-center gap-2 text-[11.5px] tracking-widest uppercase text-[#9C948C]">
          <span
            data-cursor="link"
            className="social-bracket hover:text-[#4E342E]"
          >
            GITHUB
          </span>
          <span className="text-[#D6CFC7]">·</span>
          <span
            data-cursor="link"
            className="social-bracket hover:text-[#4E342E]"
          >
            X
          </span>
          <span className="text-[#D6CFC7]">·</span>
          <span
            data-cursor="link"
            className="social-bracket hover:text-[#4E342E]"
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