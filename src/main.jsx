import React from "react";
import { createRoot } from "react-dom/client";
import "lenis/dist/lenis.css";
import App from "./App.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import "./styles/global.css";
import "./styles/animations.css"; // global.css ke BAAD hi import karna

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);
