import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { ProgressProvider } from "./context/ProgressProvider.jsx";

// Všechny styly ze starého projektu
import "./styles/style.css";
import "./styles/email.css";
import "./styles/web.css";
import "./styles/hesla.css";
import "./styles/sms.css";
import "./styles/final.css";
import "./styles/app.css"; // úpravy vzhledu – musí být poslední

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ProgressProvider>
      <App />
    </ProgressProvider>
  </StrictMode>
);
