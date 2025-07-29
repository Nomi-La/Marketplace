import "./index.css";
import "./App.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Redux
import { Provider } from "react-redux";
import { store } from "./store/store.js";

import PageRoutes from "./routes";

(function () {
  try {
    const stored = localStorage.getItem("theme");
    document.documentElement.setAttribute(
      "data-theme",
      stored === "dark" ? "dark" : "light"
    );
  } catch {
    document.documentElement.setAttribute("data-theme", "light");
  }
})();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <PageRoutes />
    </Provider>
  </StrictMode>
);
