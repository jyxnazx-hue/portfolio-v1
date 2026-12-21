import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import "./styles/main.css";
import { CustomCursor } from "./components/CustomCursor";
import { EditorialSplitView } from "./components/EditorialSplitView";
import { FilmLeaderPreloader } from "./components/FilmLeaderPreloader";

const STORAGE_KEY = "jyothsna_preloader_seen_v1";

function App() {
  const [showPreloader, setShowPreloader] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.sessionStorage.getItem(STORAGE_KEY) !== "1";
    } catch {
      return true;
    }
  });

  return (
    <>
      <Analytics />
      <CustomCursor />
      {showPreloader && (
        <FilmLeaderPreloader onComplete={() => setShowPreloader(false)} />
      )}
      <EditorialSplitView />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);