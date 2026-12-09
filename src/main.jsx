import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "./app/index.css";
import { App } from "./app/App";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* BrowserRouter envuelve TODA la app: sin él, Link/useParams/... no funcionan */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
