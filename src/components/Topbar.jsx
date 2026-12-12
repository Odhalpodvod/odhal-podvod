import { Link } from "react-router-dom";
import { useProgress } from "../hooks/useProgress.js";
import Icon from "./Icon.jsx";

// Horní lišta. Bez parametrů ukáže jméno a body, v modulu název modulu a průběžné body.
export default function Topbar({ title, icon, score }) {
  const { user } = useProgress();

  return (
    <header className="topbar">
      <Link to="/dashboard" className="logo">
        <Icon name="shieldCheck" /> Odhal podvod
      </Link>
      <div className="user-info">
        {title ? (
          <>
            <span className="topbar-item"><Icon name={icon} /> {title}</span>
            <span className="topbar-item"><Icon name="star" /> <strong>{score}</strong> b.</span>
          </>
        ) : (
          <>
            <span className="topbar-item"><Icon name="user" /> {user?.name}</span>
            <span className="topbar-item"><Icon name="star" /> <strong>{user?.points ?? 0}</strong> bodů</span>
          </>
        )}
      </div>
    </header>
  );
}
