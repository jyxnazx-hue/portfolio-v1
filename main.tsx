import React from "react";
import ReactDOM from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import "./styles/main.css";
import { CustomCursor } from "./components/CustomCursor";
import { SplitIndexView } from "./components/SplitIndexView";

function App() {
  return (
    <>
      <Analytics />
      <CustomCursor />
      <SplitIndexView />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);