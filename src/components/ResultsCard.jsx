import { Link } from "react-router-dom";
import { useT } from "../hooks/useLanguage.js";
import Icon from "./Icon.jsx";

export default function ResultsCard({ icon, title, score, text, onRetry, retryLabel, children }) {
  const t = useT();

  return (
    <section className="container">
      <div className="card results-card">
        <div className="results-icon"><Icon name={icon} /></div>
        <h1>{title}</h1>
        <p className="big-score">{score}</p>
        {text && <p className="subtitle">{text}</p>}
        {children}
        <div className="results-actions">
          <Link to="/dashboard" className="btn">{t("common.backToDashboard")}</Link>
          {onRetry && (
            <button onClick={onRetry} className="btn btn-secondary">
              <Icon name="rotate" /> {retryLabel ?? t("common.retry")}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
