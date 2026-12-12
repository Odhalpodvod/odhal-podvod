import { useEffect, useRef, useState } from "react";
import Topbar from "../../components/Topbar.jsx";
import Icon from "../../components/Icon.jsx";
import ResultsCard from "../../components/ResultsCard.jsx";
import { useProgress } from "../../hooks/useProgress.js";
import { CALL_SCENARIOS } from "../../data/hovory.js";
import { resultTier } from "../../utils/results.js";
import HovoryIntro from "./HovoryIntro.jsx";
import CallScreen from "./CallScreen.jsx";
import QrScene from "./QrScene.jsx";

const MODULE_ID = "hovory";
const MAX_POINTS = CALL_SCENARIOS.length * 2;
const VERDICT_ICON = { good: "checkCircle", ok: "info", bad: "xCircle" };
let bubbleId = 0;

export default function HovoryModule() {
  const { saveModuleResult } = useProgress();

  // ===== Stav =====
  const [phase, setPhase] = useState("intro");     // "intro" → "practice" → "results"
  const [index, setIndex] = useState(0);
  const [stage, setStage] = useState("incoming");  // hovor: "incoming" → "talk"; QR: "scan" → "scanned"
  const [chat, setChat] = useState([]);            // přepis hovoru
  const [typing, setTyping] = useState(false);
  const [choices, setChoices] = useState(null);
  const [ending, setEnding] = useState(null);
  const [seconds, setSeconds] = useState(0);       // délka hovoru
  const [results, setResults] = useState({});

  const timers = useRef([]);
  const scenario = CALL_SCENARIOS[index];
  const totalPoints = Object.values(results).reduce((s, r) => s + r.points, 0);
  const isLast = index === CALL_SCENARIOS.length - 1;

  // ===== Časovače =====
  function later(fn, ms) {
    timers.current.push(setTimeout(fn, ms));
  }
  function clearTimers() {
    timers.current.forEach(t => clearTimeout(t));
    timers.current = [];
  }
  useEffect(() => clearTimers, []);

  // Délka hovoru běží, dokud hovor neskončí
  useEffect(() => {
    if (phase !== "practice" || stage !== "talk" || ending) return;
    const id = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(id);
  }, [phase, stage, ending]);

  // Uložení výsledku, když jsou hotové všechny situace
  useEffect(() => {
    if (CALL_SCENARIOS.every(s => results[s.id])) {
      const total = Object.values(results).reduce((s, r) => s + r.points, 0);
      saveModuleResult(MODULE_ID, total, MAX_POINTS);
    }
  }, [results, saveModuleResult]);

  function addBubble(msg) {
    const bubble = { ...msg, id: ++bubbleId, time: "" };
    setChat(prev => [...prev, bubble]);
  }

  // ===== Průběh =====
  function startScenario(i) {
    clearTimers();
    const s = CALL_SCENARIOS[i];
    setIndex(i);
    setStage(s.kind === "call" ? "incoming" : "scan");
    setChat([]);
    setTyping(false);
    setChoices(null);
    setEnding(null);
    setSeconds(0);
    window.scrollTo(0, 0);
  }

  function playNode(s, nodeId) {
    const node = s.nodes[nodeId];
    setChoices(null);
    if (node.end) {
      finish(s, node);
      return;
    }
    showLines(node.lines, 0, () => setChoices(node.choices));
  }

  // Věty volajícího přicházejí postupně
  function showLines(lines, i, done) {
    if (i >= lines.length) {
      done();
      return;
    }
    setTyping(true);
    later(() => {
      setTyping(false);
      addBubble({ from: "them", text: lines[i] });
      showLines(lines, i + 1, done);
    }, 800 + Math.min(lines[i].length * 12, 1400));
  }

  function accept() {
    setStage("talk");
    const s = scenario;
    later(() => playNode(s, s.start), 400);
  }

  function decline() {
    setStage("talk"); // ukážeme obrazovku s výsledkem hovoru
    finish(scenario, scenario.nodes[scenario.decline]);
  }

  function scan() {
    setStage("scanned");
    setChoices(scenario.nodes[scenario.start].choices);
  }

  function choose(choice) {
    setChoices(null);
    if (choice.reply) addBubble({ from: "me", text: choice.reply });
    if (choice.action) addBubble({ from: "action", text: choice.action });
    const s = scenario;
    later(() => playNode(s, choice.next), 700);
  }

  function finish(s, node) {
    if (s.kind === "call") addBubble({ from: "outcome", text: node.chatNote, verdict: node.verdict });
    setResults(prev => ({ ...prev, [s.id]: { points: node.points, verdict: node.verdict } }));
    setEnding(node);
  }

  function next() {
    if (isLast) {
      clearTimers();
      setPhase("results");
      window.scrollTo(0, 0);
    } else {
      startScenario(index + 1);
    }
  }

  function retry() {
    clearTimers();
    setResults({});
    setPhase("intro");
    window.scrollTo(0, 0);
  }

  // ===== Vykreslení =====
  const topbar = <Topbar title="Hovory a QR kódy" icon="phone" score={totalPoints} />;

  if (phase === "intro") {
    return <>{topbar}<HovoryIntro onStart={() => { setPhase("practice"); startScenario(0); }} /></>;
  }

  if (phase === "results") {
    const pct = Math.round((totalPoints / MAX_POINTS) * 100);
    const tier = resultTier(pct, { great: "Výborně, telefonem tě nikdo neoblafne" });
    const best = Object.values(results).filter(r => r.verdict === "good").length;
    return (
      <>
        {topbar}
        <ResultsCard
          icon={tier.icon}
          title={tier.title}
          score={`${totalPoints} / ${MAX_POINTS} bodů`}
          text={`Nejlepší reakci jsi zvolil v ${best} z ${CALL_SCENARIOS.length} situací. Odemkla se závěrečná výzva.`}
          onRetry={retry}
        />
      </>
    );
  }

  return (
    <>
      {topbar}
      <section className="container practice">
        <aside className="task-panel">
          <div className="site-progress">
            {scenario.kind === "call" ? "Hovor" : "QR kód"} · situace {index + 1} z {CALL_SCENARIOS.length}
          </div>
          <div className="site-context">{scenario.context}</div>

          <div className="task">
            {!ending && !choices && (
              <p className="task-tip">
                {stage === "incoming" && "Telefon zvoní. Přijmeš hovor, nebo ho odmítneš?"}
                {stage === "talk" && "Poslouchej, co volající říká…"}
                {stage === "scan" && "Naskenuj QR kód a podívej se, kam vede."}
              </p>
            )}

            {choices && (
              <>
                <h3>{scenario.kind === "call" ? "Co odpovíš?" : "Co uděláš?"}</h3>
                <div className="choice-list">
                  {choices.map((c, i) => (
                    <button key={c.text} className="choice-option" onClick={() => choose(c)}>
                      <span className="choice-letter">{String.fromCharCode(65 + i)}</span>
                      <span>{c.text}</span>
                    </button>
                  ))}
                </div>
              </>
            )}

            {ending && (
              <>
                <div className={"task-result " + (ending.verdict === "good" ? "ok" : ending.verdict === "ok" ? "meh" : "bad")}>
                  <h3 className="with-icon"><Icon name={VERDICT_ICON[ending.verdict]} /> {ending.title}</h3>
                  <p className="fb-points">Získáno: +{ending.points} b. ze 2</p>
                  <p>{ending.explanation}</p>
                </div>
                <button className="btn" onClick={next}>
                  {isLast ? "Zobrazit výsledky" : <>Další situace <Icon name="arrowRight" /></>}
                </button>
              </>
            )}
          </div>
        </aside>

        {scenario.kind === "call" ? (
          <CallScreen
            scenario={scenario}
            stage={stage}
            chat={chat}
            typing={typing}
            seconds={seconds}
            ended={Boolean(ending)}
            onAccept={accept}
            onDecline={decline}
          />
        ) : (
          <QrScene scenario={scenario} scanned={stage === "scanned"} outcome={ending} onScan={scan} />
        )}
      </section>
    </>
  );
}
