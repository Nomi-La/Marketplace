import './index.css'

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import PageRoutes from "./routes";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PageRoutes />
  </StrictMode>
);
