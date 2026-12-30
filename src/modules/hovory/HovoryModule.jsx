import { useEffect, useRef, useState } from "react";
import Topbar from "../../components/Topbar.jsx";
import Icon from "../../components/Icon.jsx";
import ResultsCard from "../../components/ResultsCard.jsx";
import { useProgress } from "../../hooks/useProgress.js";
import { useLanguage } from "../../hooks/useLanguage.js";
import { resultTier } from "../../utils/results.js";
import { resolveBubble } from "../sms/chatRefs.js";
import HovoryIntro from "./HovoryIntro.jsx";
import CallScreen from "./CallScreen.jsx";
import QrScene from "./QrScene.jsx";

const MODULE_ID = "hovory";
const VERDICT_ICON = { good: "checkCircle", ok: "info", bad: "xCircle" };
let bubbleId = 0;

export default function HovoryModule() {
  const { saveModuleResult } = useProgress();
  const { t, content } = useLanguage();
  const { CALL_SCENARIOS } = content;
  const MAX_POINTS = CALL_SCENARIOS.length * 2;

  const [phase, setPhase] = useState("intro");
  const [index, setIndex] = useState(0);
  const [stage, setStage] = useState("incoming");
  const [chat, setChat] = useState([]);
  const [typing, setTyping] = useState(false);
  const [choiceNode, setChoiceNode] = useState(null);
  const [endingNode, setEndingNode] = useState(null);
  const [seconds, setSeconds] = useState(0);
  const [results, setResults] = useState({});

  const timers = useRef([]);
  const scenario = CALL_SCENARIOS[index];
  const choices = choiceNode ? scenario.nodes[choiceNode].choices : null;
  const ending = endingNode ? scenario.nodes[endingNode] : null;
  const totalPoints = Object.values(results).reduce((s, r) => s + r.points, 0);
  const isLast = index === CALL_SCENARIOS.length - 1;

  function later(fn, ms) {
    timers.current.push(setTimeout(fn, ms));
  }
  function clearTimers() {
    timers.current.forEach(id => clearTimeout(id));
    timers.current = [];
  }
  useEffect(() => clearTimers, []);

  useEffect(() => {
    if (phase !== "practice" || stage !== "talk" || endingNode) return;
    const id = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(id);
  }, [phase, stage, endingNode]);

  useEffect(() => {
    if (CALL_SCENARIOS.every(s => results[s.id])) {
      const total = Object.values(results).reduce((s, r) => s + r.points, 0);
      saveModuleResult(MODULE_ID, total, MAX_POINTS);
    }
  }, [results, saveModuleResult, CALL_SCENARIOS, MAX_POINTS]);

  function addBubble(ref) {
    const bubble = { ...ref, id: ++bubbleId, time: "" };
    setChat(prev => [...prev, bubble]);
  }

  function startScenario(i) {
    clearTimers();
    const s = CALL_SCENARIOS[i];
    setIndex(i);
    setStage(s.kind === "call" ? "incoming" : "scan");
    setChat([]);
    setTyping(false);
    setChoiceNode(null);
    setEndingNode(null);
    setSeconds(0);
    window.scrollTo(0, 0);
  }

  function playNode(s, nodeId) {
    const node = s.nodes[nodeId];
    setChoiceNode(null);
    if (node.end) {
      finish(s, nodeId);
      return;
    }
    showLines(s, nodeId, 0, () => setChoiceNode(nodeId));
  }

  function showLines(s, nodeId, i, done) {
    const lines = s.nodes[nodeId].lines;
    if (i >= lines.length) {
      done();
      return;
    }
    setTyping(true);
    later(() => {
      setTyping(false);
      addBubble({ kind: "line", node: nodeId, i });
      showLines(s, nodeId, i + 1, done);
    }, 800 + Math.min(lines[i].length * 12, 1400));
  }

  function accept() {
    setStage("talk");
    const s = scenario;
    later(() => playNode(s, s.start), 400);
  }

  function decline() {
    setStage("talk");
    finish(scenario, scenario.decline);
  }

  function scan() {
    setStage("scanned");
    setChoiceNode(scenario.start);
  }

  function choose(choiceIndex) {
    const nodeId = choiceNode;
    const choice = scenario.nodes[nodeId].choices[choiceIndex];
    setChoiceNode(null);
    if (choice.reply) addBubble({ kind: "reply", node: nodeId, choice: choiceIndex });
    if (choice.action) addBubble({ kind: "action", node: nodeId, choice: choiceIndex });
    const s = scenario;
    later(() => playNode(s, choice.next), 700);
  }

  function finish(s, nodeId) {
    const node = s.nodes[nodeId];
    if (s.kind === "call") addBubble({ kind: "outcome", node: nodeId });
    setResults(prev => ({ ...prev, [s.id]: { points: node.points, verdict: node.verdict } }));
    setEndingNode(nodeId);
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

  const topbar = <Topbar title={t("modules.hovory.title")} icon="phone" score={totalPoints} />;

  if (phase === "intro") {
    return <>{topbar}<HovoryIntro onStart={() => { setPhase("practice"); startScenario(0); }} /></>;
  }

  if (phase === "results") {
    const pct = Math.round((totalPoints / MAX_POINTS) * 100);
    const tier = resultTier(pct, t("hovory.great"), t);
    const best = Object.values(results).filter(r => r.verdict === "good").length;
    return (
      <>
        {topbar}
        <ResultsCard
          icon={tier.icon}
          title={tier.title}
          score={t("common.scoreOf", { score: totalPoints, max: MAX_POINTS, count: MAX_POINTS })}
          text={t("hovory.resultText", { best, total: CALL_SCENARIOS.length })}
          onRetry={retry}
        />
      </>
    );
  }

  const resolvedChat = chat.map(b => resolveBubble(b, scenario, "lines")).filter(Boolean);

  return (
    <>
      {topbar}
      <section className="container practice">
        <aside className="task-panel">
          <div className="site-progress">
            {t("hovory.progress", {
              kind: scenario.kind === "call" ? t("hovory.call") : t("hovory.qr"),
              n: index + 1,
              total: CALL_SCENARIOS.length
            })}
          </div>
          <div className="site-context">{scenario.context}</div>

          <div className="task">
            {!ending && !choices && (
              <p className="task-tip">
                {stage === "incoming" && t("hovory.tipIncoming")}
                {stage === "talk" && t("hovory.tipTalk")}
                {stage === "scan" && t("hovory.tipScan")}
              </p>
            )}

            {choices && (
              <>
                <h3>{scenario.kind === "call" ? t("hovory.whatAnswer") : t("common.whatWillYouDo")}</h3>
                <div className="choice-list">
                  {choices.map((c, i) => (
                    <button key={i} className="choice-option" onClick={() => choose(i)}>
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
                  <p className="fb-points">{t("common.gainedOfTwo", { count: ending.points })}</p>
                  <p>{ending.explanation}</p>
                </div>
                <button className="btn" onClick={next}>
                  {isLast ? t("common.showResults") : <>{t("common.nextSituation")} <Icon name="arrowRight" /></>}
                </button>
              </>
            )}
          </div>
        </aside>

        {scenario.kind === "call" ? (
          <CallScreen
            scenario={scenario}
            stage={stage}
            chat={resolvedChat}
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
