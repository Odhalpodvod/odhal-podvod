import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { ProgressProvider } from "./context/ProgressProvider.jsx";
import { LanguageProvider } from "./i18n/LanguageProvider.jsx";

import "./styles/style.css";
import "./styles/email.css";
import "./styles/web.css";
import "./styles/hesla.css";
import "./styles/sms.css";
import "./styles/final.css";
import "./styles/app.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <LanguageProvider>
      <ProgressProvider>
        <App />
      </ProgressProvider>
    </LanguageProvider>
  </StrictMode>
);
