import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ComingSoon from "./pages/ComingSoon.jsx";
import RequireUser from "./components/RequireUser.jsx";
import { MODULES } from "./data/modules.js";
import EmailModule from "./modules/email/EmailModule.jsx";
import WebModule from "./modules/web/WebModule.jsx";
import HeslaModule from "./modules/hesla/HeslaModule.jsx";
import SmsModule from "./modules/sms/SmsModule.jsx";
import EshopModule from "./modules/eshop/EshopModule.jsx";
import SouboryModule from "./modules/soubory/SouboryModule.jsx";
import HovoryModule from "./modules/hovory/HovoryModule.jsx";
import FinalModule from "./modules/final/FinalModule.jsx";

const READY = {
  email: <EmailModule />,
  web: <WebModule />,
  hesla: <HeslaModule />,
  sms: <SmsModule />,
  eshop: <EshopModule />,
  soubory: <SouboryModule />,
  hovory: <HovoryModule />,
  final: <FinalModule />
};

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route element={<RequireUser />}>
          <Route path="/dashboard" element={<Dashboard />} />

          {MODULES.map(m => (
            <Route key={m.id} path={m.path} element={READY[m.id] ?? <ComingSoon module={m} />} />
          ))}
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}
