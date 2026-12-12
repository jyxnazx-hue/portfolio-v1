import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/main.css";
import { CustomCursor } from "./components/CustomCursor";
import { AsciiBackground } from "./components/AsciiBackground";

function App() {
  return (
    <>
      <CustomCursor />
      <AsciiBackground />
      <main className="relative z-10 min-h-screen bg-[#FAFAFA]/70 text-neutral-900 flex items-center justify-center p-6 font-sans antialiased select-text selection:bg-neutral-900 selection:text-white">
        <div className="text-center space-y-1.5">
          <h1 className="text-[18px] font-medium tracking-tight text-neutral-950">
            Jyothsna
          </h1>
          <p className="text-[15px] text-neutral-500">
            Product Designer
          </p>
        </div>
      </main>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);