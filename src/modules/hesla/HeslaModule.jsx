import { useState } from "react";
import Topbar from "../../components/Topbar.jsx";
import Icon from "../../components/Icon.jsx";
import ResultsCard from "../../components/ResultsCard.jsx";
import { useProgress } from "../../hooks/useProgress.js";
import { CHALLENGES, PAIRS, MYTHS } from "../../data/hesla.js";
import { resultTier } from "../../utils/results.js";
import HeslaIntro from "./HeslaIntro.jsx";
import Stepper from "./Stepper.jsx";
import Lab from "./Lab.jsx";
import PairsQuiz from "./PairsQuiz.jsx";
import MythsQuiz from "./MythsQuiz.jsx";

const MODULE_ID = "hesla";
const MAX_POINTS = CHALLENGES.reduce((s, c) => s + c.points, 0) + PAIRS.length + MYTHS.length;

export default function HeslaModule() {
  const { saveModuleResult } = useProgress();

  // ===== Stav =====
  const [phase, setPhase] = useState("intro");   // "intro" → "lab" → "pairs" → "myths" → "results"
  const [done, setDone] = useState([]);           // splněné výzvy (id)
  const [pairAnswers, setPairAnswers] = useState([]);   // true/false za každou dvojici
  const [mythAnswers, setMythAnswers] = useState([]);   // true/false za každé tvrzení

  // Body se počítají z odpovědí (nemůžou se omylem přičíst dvakrát)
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

  // ===== Vykreslení =====
  const topbar = <Topbar title="Silná hesla" icon="key" score={score} />;

  if (phase === "intro") {
    return <>{topbar}<HeslaIntro onStart={() => goTo("lab")} /></>;
  }

  if (phase === "results") {
    const pct = Math.round((score / MAX_POINTS) * 100);
    const tier = resultTier(pct, { great: "Výborně, hesla máš v malíčku!" });
    return (
      <>
        {topbar}
        <ResultsCard
          icon={tier.icon}
          title={tier.title}
          score={`${score} / ${MAX_POINTS} bodů`}
          text={`Výzvy: ${done.length}/${CHALLENGES.length} · Dvojice: ${pairCorrect}/${PAIRS.length} · Mýty: ${mythCorrect}/${MYTHS.length}. Další modul je odemčený!`}
          onRetry={retry}
        >
          <ul className="takeaways">
            <li><Icon name="listChecks" /> Délka je víc než složitost</li>
            <li><Icon name="users" /> Každý účet jiné heslo</li>
            <li><Icon name="key" /> Správce hesel si pamatuje za tebe</li>
            <li><Icon name="smartphone" /> Zapni si dvoufázové ověření</li>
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
