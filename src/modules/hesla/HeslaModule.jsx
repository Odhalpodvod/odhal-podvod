import { useState } from "react";
import Topbar from "../../components/Topbar.jsx";
import Icon from "../../components/Icon.jsx";
import ResultsCard from "../../components/ResultsCard.jsx";
import { useProgress } from "../../hooks/useProgress.js";
import { useLanguage } from "../../hooks/useLanguage.js";
import { resultTier } from "../../utils/results.js";
import HeslaIntro from "./HeslaIntro.jsx";
import Stepper from "./Stepper.jsx";
import Lab from "./Lab.jsx";
import PairsQuiz from "./PairsQuiz.jsx";
import MythsQuiz from "./MythsQuiz.jsx";

const MODULE_ID = "hesla";
const TAKEAWAY_ICONS = ["listChecks", "users", "key", "smartphone"];

export default function HeslaModule() {
  const { saveModuleResult } = useProgress();
  const { t, content } = useLanguage();
  const { CHALLENGES, PAIRS, MYTHS } = content;
  const MAX_POINTS = CHALLENGES.reduce((s, c) => s + c.points, 0) + PAIRS.length + MYTHS.length;

  const [phase, setPhase] = useState("intro");
  const [done, setDone] = useState([]);
  const [pairAnswers, setPairAnswers] = useState([]);
  const [mythAnswers, setMythAnswers] = useState([]);

  const challengePoints = CHALLENGES.filter(c => done.includes(c.id)).reduce((s, c) => s + c.points, 0);
  const pairCorrect = pairAnswers.filter(Boolean).length;
  const mythCorrect = mythAnswers.filter(Boolean).length;
  const score = challengePoints + pairCorrect + mythCorrect;

  function goTo(next) {
    setPhase(next);
    window.scrollTo(0, 0);
  }

  function completeChallenge(id) {
    setDone(prev => (prev.includes(id) ? prev : [...prev, id]));
  }

  function finish() {
    saveModuleResult(MODULE_ID, score, MAX_POINTS);
    goTo("results");
  }

  function retry() {
    setDone([]);
    setPairAnswers([]);
    setMythAnswers([]);
    goTo("intro");
  }

  const topbar = <Topbar title={t("modules.hesla.title")} icon="key" score={score} />;

  if (phase === "intro") {
    return <>{topbar}<HeslaIntro onStart={() => goTo("lab")} /></>;
  }

  if (phase === "results") {
    const pct = Math.round((score / MAX_POINTS) * 100);
    const tier = resultTier(pct, t("hesla.great"), t);
    return (
      <>
        {topbar}
        <ResultsCard
          icon={tier.icon}
          title={tier.title}
          score={t("common.scoreOf", { score, max: MAX_POINTS, count: MAX_POINTS })}
          text={t("hesla.resultText", {
            challenges: done.length, challengesTotal: CHALLENGES.length,
            pairs: pairCorrect, pairsTotal: PAIRS.length,
            myths: mythCorrect, mythsTotal: MYTHS.length
          })}
          onRetry={retry}
        >
          <ul className="takeaways">
            {t("hesla.takeaways").map((text, i) => (
              <li key={i}><Icon name={TAKEAWAY_ICONS[i]} /> {text}</li>
            ))}
          </ul>
        </ResultsCard>
      </>
    );
  }

  return (
    <>
      {topbar}
      <section className="container">
        <Stepper step={phase} />

        {phase === "lab" && (
          <Lab done={done} onComplete={completeChallenge} onNext={() => goTo("pairs")} />
        )}
        {phase === "pairs" && (
          <PairsQuiz
            onAnswer={ok => setPairAnswers(prev => [...prev, ok])}
            onFinish={() => goTo("myths")}
          />
        )}
        {phase === "myths" && (
          <MythsQuiz
            onAnswer={ok => setMythAnswers(prev => [...prev, ok])}
            onFinish={finish}
          />
        )}
      </section>
    </>
  );
}
