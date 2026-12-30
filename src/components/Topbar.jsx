import { Link } from "react-router-dom";
import { useProgress } from "../hooks/useProgress.js";
import { useT } from "../hooks/useLanguage.js";
import Icon from "./Icon.jsx";
import LanguageSwitcher from "./LanguageSwitcher.jsx";

export default function Topbar({ title, icon, score }) {
  const { user } = useProgress();
  const t = useT();
  const points = user?.points ?? 0;

  return (
    <header className="topbar">
      <Link to="/dashboard" className="logo">
        <Icon name="shieldCheck" /> {t("common.appName")}
      </Link>
      <div className="user-info">
        {title ? (
          <>
            <span className="topbar-item"><Icon name={icon} /> {title}</span>
            <span className="topbar-item"><Icon name="star" /> <strong>{score}</strong> {t("topbar.short")}</span>
          </>
        ) : (
          <>
            <span className="topbar-item"><Icon name="user" /> {user?.name}</span>
            <span className="topbar-item"><Icon name="star" /> <strong>{points}</strong> {t("topbar.points", { count: points })}</span>
          </>
        )}
        <LanguageSwitcher />
      </div>
    </header>
  );
}
