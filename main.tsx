import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/main.css";
import { CustomCursor } from "./components/CustomCursor";

function PlaceholderApp() {
  return (
    <>
      <CustomCursor />
      <main className="min-h-screen bg-[#0A0A0A] text-[#EDEDED] flex flex-col justify-between p-6 md:p-12 font-sans antialiased selection:bg-white selection:text-black">
        <header className="flex items-center justify-between text-[15px] text-neutral-400">
          <span>jyothsna.xyz</span>
          <span className="inline-flex items-center gap-2 text-[13px] tracking-wide uppercase text-neutral-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Building · In Progress
          </span>
        </header>

        <section className="max-w-md space-y-2.5">
          <h1 className="text-[18px] font-medium tracking-tight text-white">
            Jyothsna Baddigam
          </h1>
          <p className="text-[15px] leading-relaxed text-neutral-400">
            Product Architecture, Human-AI Interaction, and Design Engineering.
            Currently in progress — launching soon.
          </p>
        </section>

        <footer className="flex items-center justify-between text-[13px] text-neutral-500">
          <span>2026</span>
          <a
            href="https://github.com/jyxnazx-hue"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub ↗
          </a>
        </footer>
      </main>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <PlaceholderApp />
  </React.StrictMode>
);