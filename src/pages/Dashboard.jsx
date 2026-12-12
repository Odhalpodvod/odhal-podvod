import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Topbar from "../components/Topbar.jsx";
import Icon from "../components/Icon.jsx";
import { MODULES } from "../data/modules.js";
import { useProgress } from "../hooks/useProgress.js";

export default function Dashboard() {
  const { user, resetProgress } = useProgress();
  const [barWidth, setBarWidth] = useState(0);

  const doneCount = MODULES.filter(m => user.modules[m.id]).length;
  const percent = Math.round((doneCount / MODULES.length) * 100);

  // Malé zpoždění, aby byla vidět animace ukazatele postupu
  useEffect(() => {
    const timer = setTimeout(() => setBarWidth(percent), 100);
    return () => clearTimeout(timer);
  }, [percent]);

  function handleReset() {
    if (confirm("Opravdu chceš smazat veškerý postup?")) {
      resetProgress(); // RequireUser nás pak sám pošle na úvod
    }
  }

  return (
    <>
      <Topbar />
      <main className="container">
        <h1>Ahoj, {user.name}</h1>
        <p className="subtitle">
          Projdi cvičení postupně – další se odemkne, až dokončíš to předchozí. Na konci tě čeká závěrečná výzva.
        </p>

        <div className="progress">
          <div className="progress-bar" style={{ width: barWidth + "%" }} />
        </div>
        <p className="progress-text">
          Dokončeno {doneCount} z {MODULES.length} ({percent} %)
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
            <span><strong>Máš certifikát.</strong> Klikni a stáhni si ho.</span>
          </Link>
        )}

        <button onClick={handleReset} className="btn btn-secondary">
          <Icon name="trash" /> Smazat postup
        </button>
      </main>
    </>
  );
}

// Jedna karta modulu
function ModuleCard({ module: m, index, result, unlocked }) {
  let status;
  if (result) status = <><Icon name="checkCircle" /> Hotovo – {result.score}/{result.max} bodů</>;
  else if (unlocked) status = <>Začít <Icon name="arrowRight" /></>;
  else status = <><Icon name="lock" /> Zamčeno</>;

  const className = "module-card" + (unlocked ? "" : " locked") + (result ? " done" : "") + (m.final ? " final" : "");

  const content = (
    <>
      <div className="module-head">
        <div className="module-icon"><Icon name={m.icon} /></div>
        <span className="module-number">{m.final ? "Finále" : `Cvičení ${index + 1}`}</span>
      </div>
      <h3>{m.title}</h3>
      <p>{m.desc}</p>
      <div className="module-status">{status}</div>
    </>
  );

  return unlocked
    ? <Link to={m.path} className={className}>{content}</Link>
    : <div className={className}>{content}</div>;
}
