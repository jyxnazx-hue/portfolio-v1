import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import "./styles/main.css";
import { CustomCursor } from "./components/CustomCursor";
import { AsciiBackground } from "./components/AsciiBackground";
import { LeafMark } from "./components/LeafMark";

const FRAMES = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];

function AsciiLoader() {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setFrame((prev) => (prev + 1) % FRAMES.length);
    }, 90);
    return () => clearInterval(id);
  }, []);

  return (
    <span aria-hidden="true" className="inline-block w-3 text-neutral-700">
      {FRAMES[frame]}
    </span>
  );
}

function App() {
  return (
    <>
      <CustomCursor />
      <AsciiBackground />
      <main className="relative z-10 min-h-screen bg-[#FAFAFA]/65 text-neutral-900 flex flex-col items-center justify-between px-6 py-10 md:py-12 font-sans font-medium antialiased select-text selection:bg-neutral-200 selection:text-neutral-950">
        {/* Top signature mark */}
        <header className="flex items-center justify-center">
          <LeafMark />
        </header>

        {/* Centered identity & positioning */}
        <section className="max-w-sm text-center space-y-4">
          <div className="space-y-1.5">
            <h1 className="text-[18px] font-medium tracking-tight text-neutral-950">
              Jyothsna
            </h1>
            <p className="text-[15px] font-medium leading-relaxed text-neutral-600">
              Designing spatial interfaces, Human-AI interaction systems, and
              tactile software from first principles.
            </p>
          </div>

          <div className="pt-1 flex items-center justify-center font-mono text-[12px] font-medium tracking-wide text-neutral-500">
            <span className="inline-flex items-center gap-1.5">
              <AsciiLoader />
              <span>building in progress</span>
            </span>
          </div>
        </section>

        {/* Footer social placeholders */}
        <footer className="flex items-center justify-center gap-3 font-mono text-[12px] font-medium tracking-wide text-neutral-400">
          <span
            data-cursor="link"
            className="px-1.5 py-1 hover:text-neutral-900 transition-colors"
          >
            GITHUB
          </span>
          <span className="text-neutral-300">·</span>
          <span
            data-cursor="link"
            className="px-1.5 py-1 hover:text-neutral-900 transition-colors"
          >
            X
          </span>
          <span className="text-neutral-300">·</span>
          <span
            data-cursor="link"
            className="px-1.5 py-1 hover:text-neutral-900 transition-colors"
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