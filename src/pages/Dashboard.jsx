import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Topbar from "../components/Topbar.jsx";
import Icon from "../components/Icon.jsx";
import { MODULES } from "../data/modules.js";
import { useProgress } from "../hooks/useProgress.js";
import { useT } from "../hooks/useLanguage.js";

export default function Dashboard() {
  const { user, resetProgress } = useProgress();
  const t = useT();
  const [barWidth, setBarWidth] = useState(0);

  const doneCount = MODULES.filter(m => user.modules[m.id]).length;
  const percent = Math.round((doneCount / MODULES.length) * 100);

  useEffect(() => {
    const timer = setTimeout(() => setBarWidth(percent), 100);
    return () => clearTimeout(timer);
  }, [percent]);

  function handleReset() {
    if (confirm(t("dashboard.confirmReset"))) {
      resetProgress();
    }
  }

  return (
    <>
      <Topbar />
      <main className="container">
        <h1>{t("dashboard.hello", { name: user.name })}</h1>
        <p className="subtitle">{t("dashboard.subtitle")}</p>

        <div className="progress">
          <div className="progress-bar" style={{ width: barWidth + "%" }} />
        </div>
        <p className="progress-text">
          {t("dashboard.progress", { done: doneCount, total: MODULES.length, percent })}
        </p>

        <div className="modules">
          {MODULES.map((m, index) => (
            <ModuleCard
              key={m.id}
              module={m}
              index={index}
              result={user.modules[m.id]}
              unlocked={index === 0 || Boolean(user.modules[MODULES[index - 1].id])}
            />
          ))}
        </div>

        {user.certificate && (
          <Link to="/final?cert=1" className="cert-banner">
            <Icon name="award" size={28} />
            <span><strong>{t("dashboard.certTitle")}</strong> {t("dashboard.certText")}</span>
          </Link>
        )}

        <button onClick={handleReset} className="btn btn-secondary">
          <Icon name="trash" /> {t("dashboard.reset")}
        </button>
      </main>
    </>
  );
}

function ModuleCard({ module: m, index, result, unlocked }) {
  const t = useT();

  let status;
  if (result) status = <><Icon name="checkCircle" /> {t("dashboard.done", { score: result.score, max: result.max, count: result.max })}</>;
  else if (unlocked) status = <>{t("dashboard.start")} <Icon name="arrowRight" /></>;
  else status = <><Icon name="lock" /> {t("dashboard.locked")}</>;

  const className = "module-card" + (unlocked ? "" : " locked") + (result ? " done" : "") + (m.final ? " final" : "");

  const content = (
    <>
      <div className="module-head">
        <div className="module-icon"><Icon name={m.icon} /></div>
        <span className="module-number">{m.final ? t("dashboard.final") : t("dashboard.exercise", { n: index + 1 })}</span>
      </div>
      <h3>{t(`modules.${m.id}.title`)}</h3>
      <p>{t(`modules.${m.id}.desc`)}</p>
      <div className="module-status">{status}</div>
    </>
  );

  return unlocked
    ? <Link to={m.path} className={className}>{content}</Link>
    : <div className={className}>{content}</div>;
}
