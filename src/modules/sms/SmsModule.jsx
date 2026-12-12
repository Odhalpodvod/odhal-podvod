import { useEffect, useRef, useState } from "react";
import Topbar from "../../components/Topbar.jsx";
import Icon from "../../components/Icon.jsx";
import Modal from "../../components/Modal.jsx";
import ResultsCard from "../../components/ResultsCard.jsx";
import { useProgress } from "../../hooks/useProgress.js";
import { SMS_SCENARIOS } from "../../data/sms.js";
import { resultTier, nowTime } from "../../utils/results.js";
import SmsIntro from "./SmsIntro.jsx";
import Phone from "./Phone.jsx";

const MODULE_ID = "sms";
const MAX_POINTS = SMS_SCENARIOS.length * 2;
let bubbleId = 0;

export default function SmsModule() {
  const { saveModuleResult } = useProgress();

  // ===== Stav =====
  const [phase, setPhase] = useState("intro");     // "intro" → "practice" → "results"
  const [index, setIndex] = useState(0);           // aktuální scénář
  const [chat, setChat] = useState([]);            // bubliny v telefonu
  const [typing, setTyping] = useState(false);     // animace „píše…“
  const [choices, setChoices] = useState(null);    // nabízené reakce
  const [ending, setEnding] = useState(null);      // konec scénáře (vyhodnocení)
  const [results, setResults] = useState({});      // { idScénáře: { points, verdict } }
  const [modalLink, setModalLink] = useState(null);

  const timers = useRef([]);
  const feedbackRef = useRef(null);
  const scenario = SMS_SCENARIOS[index];
  const totalPoints = Object.values(results).reduce((s, r) => s + r.points, 0);

  // ===== Časovače (zprávy přicházejí postupně) =====
  function later(fn, ms) {
    timers.current.push(setTimeout(fn, ms));
  }
  function clearTimers() {
    timers.current.forEach(t => clearTimeout(t));
    timers.current = [];
  }
  // Při odchodu ze stránky časovače zrušíme
  useEffect(() => clearTimers, []);

  // Když jsou hotové všechny scénáře, uložíme výsledek
  useEffect(() => {
    if (SMS_SCENARIOS.every(s => results[s.id])) {
      const total = Object.values(results).reduce((s, r) => s + r.points, 0);
      saveModuleResult(MODULE_ID, total, MAX_POINTS);
    }
  }, [results, saveModuleResult]);

  // Na mobilu po konci scénáře posuneme stránku k vyhodnocení
  useEffect(() => {
    if (ending && window.matchMedia("(max-width: 860px)").matches) {
      feedbackRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [ending]);

  function addBubble(msg) {
    const bubble = { ...msg, id: ++bubbleId, time: nowTime() };
    setChat(prev => [...prev, bubble]);
  }

  // ===== Přehrání příběhu =====
  function startScenario(i) {
    clearTimers();
    setIndex(i);
    setChat([]);
    setChoices(null);
    setEnding(null);
    setTyping(false);
    window.scrollTo(0, 0);
    const s = SMS_SCENARIOS[i];
    later(() => playNode(s, s.start), 500);
  }

  function playNode(s, nodeId) {
    const node = s.nodes[nodeId];
    setChoices(null);
    if (node.end) {
      finish(s, node);
      return;
    }
    showMessages(node.messages, 0, () => setChoices(node.choices));
  }

  // Zobrazí zprávy postupně (zprávy od druhé strany s animací „píše…“)
  function showMessages(messages, i, done) {
    if (i >= messages.length) {
      done();
      return;
    }
    const msg = messages[i];
    if (msg.from === "them") {
      setTyping(true);
      later(() => {
        setTyping(false);
        addBubble(msg);
        showMessages(messages, i + 1, done);
      }, 700 + Math.min(msg.text.length * 15, 1400));
    } else {
      later(() => {
        addBubble(msg);
        showMessages(messages, i + 1, done);
      }, 400);
    }
  }

  function choose(choice) {
    setChoices(null);
    if (choice.reply) addBubble({ from: "me", text: choice.reply });
    if (choice.action) addBubble({ from: "action", text: choice.action });
    const s = scenario;
    later(() => playNode(s, choice.next), 900);
  }

  function finish(s, node) {
    addBubble({ from: "outcome", text: node.chatNote, verdict: node.verdict });
    setResults(prev => ({ ...prev, [s.id]: { points: node.points, verdict: node.verdict } }));
    setEnding(node);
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

  // ===== Vykreslení =====
  const topbar = <Topbar title="Podvodné SMS" icon="message" score={totalPoints} />;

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
    const tier = resultTier(pct, { great: "Výborně, na tebe si podvodníci nepřijdou!" });
    const best = Object.values(results).filter(r => r.verdict === "good").length;
    const fooled = Object.values(results).filter(r => r.verdict === "bad").length;

    return (
      <>
        {topbar}
        <ResultsCard
          icon={tier.icon}
          title={tier.title}
          score={`${totalPoints} / ${MAX_POINTS} bodů`}
          text={
            `Nejlepší reakci jsi zvolil v ${best} z ${SMS_SCENARIOS.length} situací` +
            (fooled > 0 ? ` a naletěl jsi ${fooled}×. ` : " a ani jednou jsi nenaletěl! ") +
            "Odemkla se závěrečná výzva!"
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
  } catch { /* necháme celý odkaz */ }

  return (
    <>
      {topbar}

      <section className="container sms-layout">
        <div className="sms-info">
          <div className="sms-progress">Zpráva {index + 1} z {SMS_SCENARIOS.length}</div>
          <div className="sms-context">{scenario.context}</div>
        </div>

        <Phone
          scenario={scenario}
          chat={chat}
          typing={typing}
          choices={choices}
          onChoose={choose}
          onLink={setModalLink}
        />

        <div className="sms-feedback" ref={feedbackRef}>
          {!ending ? (
            <div className="sms-hint">
              <Icon name="lightbulb" /> Přečti si zprávu a vyber, jak zareaguješ. Na odkaz ve zprávě můžeš klepnout – nic se neotevře,
              jen uvidíš, kam vede.
            </div>
          ) : (
            <>
              <div className={"sms-result " + ending.verdict}>
                <h3 className="with-icon"><Icon name={ending.verdict === "good" ? "checkCircle" : ending.verdict === "ok" ? "info" : "xCircle"} /> {ending.title}</h3>
                <p className="fb-points">Získáno: +{ending.points} b. ze 2</p>
                <p>{ending.text}</p>
              </div>
              <button className="btn" onClick={next}>
                {isLast ? "Zobrazit výsledky" : <>Další zpráva <Icon name="arrowRight" /></>}
              </button>
            </>
          )}
        </div>
      </section>

      {modalLink && (
        <Modal onClose={() => setModalLink(null)}>
          <h3 className="with-icon"><Icon name="link" /> Odkaz ve zprávě</h3>
          <p className="modal-label">Celá adresa:</p>
          <p className="modal-url">{modalUrl}</p>
          <p className="modal-domain">Hlavní doména: <strong>{modalDomain}</strong></p>
          <p className="modal-note">
            Vzpomeň si na modul Falešné weby – patří tahle doména tomu, za koho se odesílatel vydává?
            V simulaci se nic neotevře.
          </p>
          <div className="modal-actions">
            <button className="btn btn-secondary" onClick={() => setModalLink(null)}>Zavřít</button>
          </div>
        </Modal>
      )}
    </>
  );
}
