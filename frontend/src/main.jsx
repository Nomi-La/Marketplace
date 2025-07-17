import "./index.css";
import './App.css'

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Redux
import { Provider } from "react-redux";
import { store } from "./store/store.js";

import PageRoutes from "./routes";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <PageRoutes />
    </Provider>
  </StrictMode>
);
