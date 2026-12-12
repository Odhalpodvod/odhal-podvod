import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Topbar from "../../components/Topbar.jsx";
import Icon from "../../components/Icon.jsx";
import ResultsCard from "../../components/ResultsCard.jsx";
import { useProgress } from "../../hooks/useProgress.js";
import { ITEMS } from "../../data/final.js";
import { DEFAULT_TIME, TYPE_LABELS, TYPE_ICONS, getAnswers, maxScore, passCount } from "./finalLogic.js";
import FinalIntro from "./FinalIntro.jsx";
import ItemContent from "./ItemContent.jsx";
import Certificate from "./Certificate.jsx";

const MODULE_ID = "final";
const COUNTDOWN = ["3", "2", "1", "Start"];
const PASS = passCount(ITEMS);

export default function FinalModule() {
  const { user, saveModuleResult, saveCertificate } = useProgress();
  const [searchParams, setSearchParams] = useSearchParams();

  // ===== Stav =====
  // "intro" → "countdown" → "game" → "end"   (nebo rovnou "cert" z dashboardu)
  const [phase, setPhase] = useState(
    searchParams.get("cert") && user.certificate ? "cert" : "intro"
  );
  const [countIdx, setCountIdx] = useState(0);
  const [current, setCurrent] = useState(0);
  const [timeLeft, setTimeLeft] = useState(DEFAULT_TIME);
  const [picked, setPicked] = useState(null);       // index odpovědi (null = ještě ne)
  const [answered, setAnswered] = useState(false);
  const [feedback, setFeedback] = useState(null);   // { correct, timedOut, gained, speedBonus, comboBonus }
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [history, setHistory] = useState([]);       // { item, correct, timedOut }
  const [cardKey, setCardKey] = useState(0);        // restart animace karty
  const feedbackRef = useRef(null);

  const item = ITEMS[current];
  const itemTime = item.time || DEFAULT_TIME;
  const correctCount = history.filter(h => h.correct).length;

  // ===== Odpočet 3-2-1 =====
  useEffect(() => {
    if (phase !== "countdown") return;
    const t = setTimeout(() => {
      if (countIdx < COUNTDOWN.length - 1) setCountIdx(countIdx + 1);
      else startItem(0);
    }, 700);
    return () => clearTimeout(t);
  });

  // ===== Časomíra =====
  useEffect(() => {
    if (phase !== "game" || answered) return;
    const id = setInterval(() => setTimeLeft(t => Math.max(0, t - 0.1)), 100);
    return () => clearInterval(id);
  }, [phase, answered, current]);

  // Čas vypršel
  useEffect(() => {
    if (phase === "game" && !answered && timeLeft <= 0) answer(null);
  });

  // ===== Ovládání klávesnicí (1, 2, 3 a Enter) =====
  useEffect(() => {
    if (phase !== "game") return;
    function onKey(e) {
      if (!answered) {
        const n = parseInt(e.key, 10);
        if (n >= 1 && n <= getAnswers(item).length) answer(n - 1);
      } else if (e.key === "Enter") {
        e.preventDefault();
        goNext();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  // ===== Akce =====
  function startCountdown() {
    setSearchParams({});
    setCountIdx(0);
    setPhase("countdown");
  }

  function startItem(i) {
    setCurrent(i);
    setTimeLeft(ITEMS[i].time || DEFAULT_TIME);
    setPicked(null);
    setAnswered(false);
    setFeedback(null);
    setCardKey(k => k + 1);
    setPhase("game");
    window.scrollTo(0, 0);
  }

  function answer(index) {
    if (answered) return;
    const correct = index === item.correct;
    let speedBonus = 0;
    let comboBonus = 0;
    let gained = 0;
    let newStreak = 0;

    if (correct) {
      newStreak = streak + 1;
      speedBonus = Math.round((100 * timeLeft) / itemTime);
      comboBonus = Math.min((newStreak - 1) * 20, 100);
      gained = 100 + speedBonus + comboBonus;
    }

    setAnswered(true);
    setPicked(index);
    setStreak(newStreak);
    setBestStreak(Math.max(bestStreak, newStreak));
    setScore(score + gained);
    setHistory([...history, { item, correct, timedOut: index === null }]);
    setFeedback({ correct, timedOut: index === null, gained, speedBonus, comboBonus });

    // Na mobilu posunout k vysvětlení
    if (window.matchMedia("(max-width: 800px)").matches) {
      setTimeout(() => feedbackRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
    }
  }

  function goNext() {
    if (!answered) return;
    if (current === ITEMS.length - 1) showEnd();
    else startItem(current + 1);
  }

  function showEnd() {
    saveModuleResult(MODULE_ID, correctCount, ITEMS.length);
    if (correctCount >= PASS) {
      saveCertificate({
        date: new Date().toISOString(),
        correct: correctCount,
        total: ITEMS.length,
        score
      });
    }
    setPhase("end");
    window.scrollTo(0, 0);
  }

  function retry() {
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setHistory([]);
    setCurrent(0);
    setSearchParams({});
    setPhase("intro");
    window.scrollTo(0, 0);
  }

  // ===== Vykreslení =====
  const topbar = <Topbar title="Den v kanceláři" icon="briefcase" score={score} />;

  if (phase === "intro") {
    return (
      <>
        {topbar}
        <FinalIntro
          total={ITEMS.length}
          pass={PASS}
          hasCertificate={Boolean(user.certificate)}
          onStart={startCountdown}
          onShowCert={() => setPhase("cert")}
        />
      </>
    );
  }

  if (phase === "countdown") {
    return (
      <>
        {topbar}
        <div className="countdown">
          <span key={countIdx}>{COUNTDOWN[countIdx]}</span>
        </div>
      </>
    );
  }

  if (phase === "cert") {
    return <>{topbar}<Certificate /></>;
  }

  if (phase === "end") {
    const passed = correctCount >= PASS;
    let icon, title;
    if (correctCount === ITEMS.length) { icon = "trophy"; title = "Perfektní den – ani jedna chyba"; }
    else if (passed) { icon = "award"; title = "Výcvik dokončen"; }
    else if (correctCount >= PASS - 3) { icon = "checkCircle"; title = "Těsně vedle"; }
    else { icon = "target"; title = "Ještě to chce trénink"; }

    const mistakes = history.filter(h => !h.correct);

    return (
      <>
        {topbar}
        <ResultsCard icon={icon} title={title} score={`${score} bodů`} onRetry={retry} retryLabel="Hrát znovu">
          <div className="stats-row">
            <span className="stat"><Icon name="checkCircle" /> Správně: {correctCount} / {ITEMS.length}</span>
            <span className="stat"><Icon name="flame" /> Nejdelší série: {bestStreak}</span>
            <span className="stat"><Icon name="target" /> Maximum: {maxScore(ITEMS)} b.</span>
          </div>

          {passed ? (
            <p className="pass-box">Získal jsi certifikát – najdeš ho níže a můžeš si ho stáhnout.</p>
          ) : (
            <p className="fail-box">
              Na certifikát potřebuješ aspoň {PASS} správných odpovědí. Teď jich máš {correctCount}.
              Projdi si chyby níže a zkus to znovu.
            </p>
          )}

          <div className="review">
            {mistakes.length > 0 ? (
              <>
                <h3>Na co si příště dát pozor</h3>
                <ul>
                  {mistakes.map((m, i) => (
                    <li key={i}>
                      <strong>
                        {TYPE_LABELS[m.item.type]} – {m.item.short}{m.timedOut ? " (čas vypršel)" : ""}:{" "}
                      </strong>
                      {m.item.explanation}
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="pass-box">Bez jediné chyby. Podvodníci u tebe nemají šanci.</p>
            )}
          </div>
        </ResultsCard>

        {passed && <Certificate />}
      </>
    );
  }

  // ===== Hra =====
  const answers = getAnswers(item);
  const isLast = current === ITEMS.length - 1;

  return (
    <>
      {topbar}
      <section className="container final-wrap">
        <div className="hud">
          <span className="hud-item"><Icon name="listChecks" /> Úkol {current + 1} / {ITEMS.length}</span>
          <span className="hud-item hud-streak"><Icon name="flame" /> {streak >= 2 ? `${streak}× v řadě` : "–"}</span>
          <span className="hud-item hud-time"><Icon name="clock" /> {Math.ceil(timeLeft)} s</span>
        </div>
        <div className={"timer" + (timeLeft <= 5 ? " warn" : "")}>
          <div className="timer-bar" style={{ width: (timeLeft / itemTime) * 100 + "%" }} />
        </div>

        <div className="game-card" key={cardKey}>
          <span className="type-badge"><Icon name={TYPE_ICONS[item.type]} /> {TYPE_LABELS[item.type]}</span>
          <h2 className="game-prompt">{item.prompt}</h2>
          <div className="game-content"><ItemContent item={item} /></div>

          <div className={"answers" + (answers.length === 2 ? " two" : "")}>
            {answers.map((text, i) => {
              let className = "answer-btn";
              if (answered && i === item.correct) className += " right";
              else if (answered && i === picked) className += " wrong";
              return (
                <button key={i} className={className} disabled={answered} onClick={() => answer(i)}>
                  <span className="key">{i + 1}</span>
                  <span>{text}</span>
                </button>
              );
            })}
          </div>

          {feedback && (
            <div className={"final-feedback " + (feedback.correct ? "ok" : "bad")} ref={feedbackRef}>
              <h3 className="with-icon">
                <Icon name={feedback.correct ? "checkCircle" : feedback.timedOut ? "clock" : "xCircle"} />
                {feedback.correct ? `Správně, +${feedback.gained} b.` : feedback.timedOut ? "Čas vypršel" : "Špatně"}
              </h3>
              {feedback.correct && (
                <p className="fb-breakdown">
                  100 za správnou odpověď + {feedback.speedBonus} za rychlost
                  {feedback.comboBonus > 0 ? ` + ${feedback.comboBonus} za sérii` : ""}
                </p>
              )}
              <p>{item.explanation}</p>
              <button className="btn" onClick={goNext}>
                {isLast ? "Zobrazit výsledky" : <>Další úkol <Icon name="arrowRight" /></>}
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
