import { Link } from "react-router-dom";
import Topbar from "../components/Topbar.jsx";
import ModuleTitle from "../components/ModuleTitle.jsx";
import { useT } from "../hooks/useLanguage.js";

export default function ComingSoon({ module }) {
  const t = useT();

  return (
    <>
      <Topbar />
      <main className="container">
        <div className="card intro-card">
          <ModuleTitle icon={module.icon}>{t(`modules.${module.id}.title`)}</ModuleTitle>
          <p className="subtitle">{t("comingSoon.text")}</p>
          <Link to="/dashboard" className="btn">{t("common.backToDashboard")}</Link>
        </div>
      </main>
    </>
  );
}
