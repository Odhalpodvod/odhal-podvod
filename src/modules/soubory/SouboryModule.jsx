import { useState } from "react";
import Topbar from "../../components/Topbar.jsx";
import Icon from "../../components/Icon.jsx";
import ResultsCard from "../../components/ResultsCard.jsx";
import { useProgress } from "../../hooks/useProgress.js";
import { useLanguage } from "../../hooks/useLanguage.js";
import { resultTier } from "../../utils/results.js";
import SouboryIntro from "./SouboryIntro.jsx";
import MockWindow from "./MockWindow.jsx";

const MODULE_ID = "soubory";
const VERDICT_ICON = { good: "checkCircle", ok: "info", bad: "xCircle" };

export default function SouboryModule() {
  const { saveModuleResult } = useProgress();
  const { t, content } = useLanguage();
  const { FILE_SCENARIOS } = content;
  const MAX_POINTS = FILE_SCENARIOS.length * 2;

  const [phase, setPhase] = useState("intro");
  const [index, setIndex] = useState(0);
  const [showDetails, setShowDetails] = useState(false);
  const [results, setResults] = useState({});

  const scenario = FILE_SCENARIOS[index];
  const result = results[scenario.id];
  const totalPoints = Object.values(results).reduce((s, r) => s + r.points, 0);
  const isLast = index === FILE_SCENARIOS.length - 1;

  function choose(i) {
    if (result) return;
    const c = scenario.choices[i];
    const newResults = { ...results, [scenario.id]: { choice: i, points: c.points, verdict: c.verdict } };
    setResults(newResults);
    setShowDetails(true);

    if (FILE_SCENARIOS.every(s => newResults[s.id])) {
      const total = Object.values(newResults).reduce((s, r) => s + r.points, 0);
      saveModuleResult(MODULE_ID, total, MAX_POINTS);
    }
  }

  function next() {
    if (isLast) {
      saveModuleResult(MODULE_ID, totalPoints, MAX_POINTS);
      setPhase("results");
    } else {
      setIndex(index + 1);
      setShowDetails(false);
    }
    window.scrollTo(0, 0);
  }

  function retry() {
    setPhase("intro");
    setIndex(0);
    setShowDetails(false);
    setResults({});
    window.scrollTo(0, 0);
  }

  const topbar = <Topbar title={t("modules.soubory.title")} icon="fileWarning" score={totalPoints} />;

  if (phase === "intro") {
    return <>{topbar}<SouboryIntro onStart={() => { setPhase("practice"); window.scrollTo(0, 0); }} /></>;
  }

  if (phase === "results") {
    const pct = Math.round((totalPoints / MAX_POINTS) * 100);
    const tier = resultTier(pct, t("soubory.great"), t);
    const best = Object.values(results).filter(r => r.verdict === "good").length;
    return (
      <>
        {topbar}
        <ResultsCard
          icon={tier.icon}
          title={tier.title}
          score={t("common.scoreOf", { score: totalPoints, max: MAX_POINTS, count: MAX_POINTS })}
          text={t("soubory.resultText", { best, total: FILE_SCENARIOS.length })}
          onRetry={retry}
        />
      </>
    );
  }

  const chosen = result ? scenario.choices[result.choice] : null;

  return (
    <>
      {topbar}
      <section className="container practice">
        <aside className="task-panel">
          <div className="site-progress">{t("common.situationOf", { n: index + 1, total: FILE_SCENARIOS.length })}</div>
          <div className="site-context">{scenario.context}</div>

          <div className="task">
            {!result ? (
              <>
                <h3>{t("common.whatWillYouDo")}</h3>
                <div className="choice-list">
                  {scenario.choices.map((c, i) => (
                    <button key={i} className="choice-option" onClick={() => choose(i)}>
                      <span className="choice-letter">{String.fromCharCode(65 + i)}</span>
                      <span>{c.text}</span>
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className={"task-result " + (chosen.verdict === "good" ? "ok" : chosen.verdict === "ok" ? "meh" : "bad")}>
                  <h3 className="with-icon"><Icon name={VERDICT_ICON[chosen.verdict]} /> {chosen.title}</h3>
                  <p className="fb-points">{t("soubory.yourChoice", { choice: chosen.text, count: chosen.points })}</p>
                  <p>{chosen.explanation}</p>
                </div>
                <button className="btn" onClick={next}>
                  {isLast ? t("common.showResults") : <>{t("common.nextSituation")} <Icon name="arrowRight" /></>}
                </button>
              </>
            )}
          </div>
        </aside>

        <div className="window-area">
          <MockWindow win={scenario.window} disabled={Boolean(result)} onButton={choose} />

          <div className="details-box">
            <button className="btn btn-secondary" onClick={() => setShowDetails(!showDetails)}>
              <Icon name={showDetails ? "eyeOff" : "search"} /> {showDetails ? t("soubory.hideDetails") : t("soubory.showDetails")}
            </button>
            {showDetails && (
              <table className="details-table">
                <tbody>
                  {scenario.details.map(([key, value]) => (
                    <tr key={key}><th>{key}</th><td>{value}</td></tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
