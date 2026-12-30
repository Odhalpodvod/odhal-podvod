import { useEffect, useRef, useState } from "react";
import Topbar from "../../components/Topbar.jsx";
import Icon from "../../components/Icon.jsx";
import Modal from "../../components/Modal.jsx";
import ResultsCard from "../../components/ResultsCard.jsx";
import { useProgress } from "../../hooks/useProgress.js";
import { useLanguage } from "../../hooks/useLanguage.js";
import { resultTier, nowTime } from "../../utils/results.js";
import { resolveBubble } from "./chatRefs.js";
import SmsIntro from "./SmsIntro.jsx";
import Phone from "./Phone.jsx";

const MODULE_ID = "sms";
let bubbleId = 0;

export default function SmsModule() {
  const { saveModuleResult } = useProgress();
  const { t, content } = useLanguage();
  const { SMS_SCENARIOS } = content;
  const MAX_POINTS = SMS_SCENARIOS.length * 2;

  const [phase, setPhase] = useState("intro");
  const [index, setIndex] = useState(0);
  const [chat, setChat] = useState([]);
  const [typing, setTyping] = useState(false);
  const [choiceNode, setChoiceNode] = useState(null);
  const [endingNode, setEndingNode] = useState(null);
  const [results, setResults] = useState({});
  const [modalLink, setModalLink] = useState(null);

  const timers = useRef([]);
  const feedbackRef = useRef(null);
  const scenario = SMS_SCENARIOS[index];
  const choices = choiceNode ? scenario.nodes[choiceNode].choices : null;
  const ending = endingNode ? scenario.nodes[endingNode] : null;
  const totalPoints = Object.values(results).reduce((s, r) => s + r.points, 0);

  function later(fn, ms) {
    timers.current.push(setTimeout(fn, ms));
  }
  function clearTimers() {
    timers.current.forEach(id => clearTimeout(id));
    timers.current = [];
  }
  useEffect(() => clearTimers, []);

  useEffect(() => {
    if (SMS_SCENARIOS.every(s => results[s.id])) {
      const total = Object.values(results).reduce((s, r) => s + r.points, 0);
      saveModuleResult(MODULE_ID, total, MAX_POINTS);
    }
  }, [results, saveModuleResult, SMS_SCENARIOS, MAX_POINTS]);

  useEffect(() => {
    if (endingNode && window.matchMedia("(max-width: 860px)").matches) {
      feedbackRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [endingNode]);

  function addBubble(ref) {
    const bubble = { ...ref, id: ++bubbleId, time: nowTime() };
    setChat(prev => [...prev, bubble]);
  }

  function startScenario(i) {
    clearTimers();
    setIndex(i);
    setChat([]);
    setChoiceNode(null);
    setEndingNode(null);
    setTyping(false);
    window.scrollTo(0, 0);
    const s = SMS_SCENARIOS[i];
    later(() => playNode(s, s.start), 500);
  }

  function playNode(s, nodeId) {
    const node = s.nodes[nodeId];
    setChoiceNode(null);
    if (node.end) {
      finish(s, nodeId);
      return;
    }
    showMessages(s, nodeId, 0, () => setChoiceNode(nodeId));
  }

  function showMessages(s, nodeId, i, done) {
    const messages = s.nodes[nodeId].messages;
    if (i >= messages.length) {
      done();
      return;
    }
    const msg = messages[i];
    if (msg.from === "them") {
      setTyping(true);
      later(() => {
        setTyping(false);
        addBubble({ kind: "line", node: nodeId, i });
        showMessages(s, nodeId, i + 1, done);
      }, 700 + Math.min(msg.text.length * 15, 1400));
    } else {
      later(() => {
        addBubble({ kind: "line", node: nodeId, i });
        showMessages(s, nodeId, i + 1, done);
      }, 400);
    }
  }

  function choose(choiceIndex) {
    const nodeId = choiceNode;
    const choice = scenario.nodes[nodeId].choices[choiceIndex];
    setChoiceNode(null);
    if (choice.reply) addBubble({ kind: "reply", node: nodeId, choice: choiceIndex });
    if (choice.action) addBubble({ kind: "action", node: nodeId, choice: choiceIndex });
    const s = scenario;
    later(() => playNode(s, choice.next), 900);
  }

  function finish(s, nodeId) {
    const node = s.nodes[nodeId];
    addBubble({ kind: "outcome", node: nodeId });
    setResults(prev => ({ ...prev, [s.id]: { points: node.points, verdict: node.verdict } }));
    setEndingNode(nodeId);
  }

  function next() {
    if (index === SMS_SCENARIOS.length - 1) {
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

  const topbar = <Topbar title={t("modules.sms.title")} icon="message" score={totalPoints} />;

  if (phase === "intro") {
    return (
      <>
        {topbar}
        <SmsIntro onStart={() => { setPhase("practice"); startScenario(0); }} />
      </>
    );
  }

  if (phase === "results") {
    const pct = Math.round((totalPoints / MAX_POINTS) * 100);
    const tier = resultTier(pct, t("sms.great"), t);
    const best = Object.values(results).filter(r => r.verdict === "good").length;
    const fooled = Object.values(results).filter(r => r.verdict === "bad").length;

    return (
      <>
        {topbar}
        <ResultsCard
          icon={tier.icon}
          title={tier.title}
          score={t("common.scoreOf", { score: totalPoints, max: MAX_POINTS, count: MAX_POINTS })}
          text={
            t("sms.resultBest", { best, total: SMS_SCENARIOS.length }) +
            (fooled > 0 ? t("sms.resultFooled", { count: fooled }) : t("sms.resultNever")) +
            t("common.nextUnlocked")
          }
          onRetry={retry}
        />
      </>
    );
  }

  const isLast = index === SMS_SCENARIOS.length - 1;
  const modalUrl = modalLink ? (modalLink.startsWith("http") ? modalLink : "https://" + modalLink) : "";
  let modalDomain = modalLink;
  try {
    if (modalLink) modalDomain = new URL(modalUrl).hostname.split(".").slice(-2).join(".");
  } catch {
    modalDomain = modalLink;
  }

  const resolvedChat = chat.map(b => resolveBubble(b, scenario)).filter(Boolean);

  return (
    <>
      {topbar}

      <section className="container sms-layout">
        <div className="sms-info">
          <div className="sms-progress">{t("sms.messageOf", { n: index + 1, total: SMS_SCENARIOS.length })}</div>
          <div className="sms-context">{scenario.context}</div>
        </div>

        <Phone
          scenario={scenario}
          chat={resolvedChat}
          typing={typing}
          choices={choices}
          onChoose={choose}
          onLink={setModalLink}
        />

        <div className="sms-feedback" ref={feedbackRef}>
          {!ending ? (
            <div className="sms-hint">
              <Icon name="lightbulb" /> {t("sms.hint")}
            </div>
          ) : (
            <>
              <div className={"sms-result " + ending.verdict}>
                <h3 className="with-icon"><Icon name={ending.verdict === "good" ? "checkCircle" : ending.verdict === "ok" ? "info" : "xCircle"} /> {ending.title}</h3>
                <p className="fb-points">{t("common.gainedOfTwo", { count: ending.points })}</p>
                <p>{ending.text}</p>
              </div>
              <button className="btn" onClick={next}>
                {isLast ? t("common.showResults") : <>{t("sms.nextMessage")} <Icon name="arrowRight" /></>}
              </button>
            </>
          )}
        </div>
      </section>

      {modalLink && (
        <Modal onClose={() => setModalLink(null)}>
          <h3 className="with-icon"><Icon name="link" /> {t("sms.linkTitle")}</h3>
          <p className="modal-label">{t("sms.fullAddress")}</p>
          <p className="modal-url">{modalUrl}</p>
          <p className="modal-domain">{t("sms.mainDomain")} <strong>{modalDomain}</strong></p>
          <p className="modal-note">{t("sms.linkNote")}</p>
          <div className="modal-actions">
            <button className="btn btn-secondary" onClick={() => setModalLink(null)}>{t("common.close")}</button>
          </div>
        </Modal>
      )}
    </>
  );
}
