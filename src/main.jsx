import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import RoodContext from "./context/RoodContext";
import "./index.scss";

createRoot(document.getElementById("root")).render(
    <BrowserRouter>
      <RoodContext>
        <App />
      </RoodContext>
    </BrowserRouter>
);
