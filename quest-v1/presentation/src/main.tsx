import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

// Detect @property support for v2-counter fallback strategy.
// When unsupported, CSS counter animation can't work — JS flag lets CSS
// show the fallback text instead of a stuck "0".
if (typeof CSS !== "undefined" && typeof CSS.registerProperty === "function") {
  document.documentElement.classList.add("supports-property");
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
