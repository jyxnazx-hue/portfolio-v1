import React from "react";
import ReactDOM from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import "./styles/main.css";
import { CustomCursor } from "./components/CustomCursor";
import { EditorialSplitView } from "./components/EditorialSplitView";

function App() {
  return (
    <>
      <Analytics />
      <CustomCursor />
      <EditorialSplitView />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);