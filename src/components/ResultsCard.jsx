import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";

// Obrazovka s výsledky – sdílená všemi moduly
export default function ResultsCard({ icon, title, score, text, onRetry, retryLabel = "Zkusit znovu", children }) {
  return (
    <section className="container">
      <div className="card results-card">
        <div className="results-icon"><Icon name={icon} /></div>
        <h1>{title}</h1>
        <p className="big-score">{score}</p>
        {text && <p className="subtitle">{text}</p>}
        {children}
        <div className="results-actions">
          <Link to="/dashboard" className="btn">Zpět na přehled</Link>
          {onRetry && (
            <button onClick={onRetry} className="btn btn-secondary">
              <Icon name="rotate" /> {retryLabel}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
