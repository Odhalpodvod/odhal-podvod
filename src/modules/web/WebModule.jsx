import { useState } from "react";
import Topbar from "../../components/Topbar.jsx";
import Icon from "../../components/Icon.jsx";
import Modal from "../../components/Modal.jsx";
import ResultsCard from "../../components/ResultsCard.jsx";
import { useProgress } from "../../hooks/useProgress.js";
import { SITES } from "../../data/weby.js";
import { resultTier } from "../../utils/results.js";
import { parseUrl, checkDomain, evaluateSite } from "./webLogic.js";
import WebIntro from "./WebIntro.jsx";
import Browser from "./Browser.jsx";
import SitePage from "./SitePage.jsx";
import Outcome from "./Outcome.jsx";
import TaskPanel from "./TaskPanel.jsx";

const MODULE_ID = "web";
const sites = SITES.map(s => ({ ...s, parsed: parseUrl(s.url) }));
const MAX_POINTS = sites.length * 3;

export default function WebModule() {
  const { user, saveModuleResult } = useProgress();

  // ===== Stav =====
  const [phase, setPhase] = useState("intro");         // "intro" → "practice" → "results"
  const [index, setIndex] = useState(0);               // aktuální stránka
  const [step, setStep] = useState("domain");          // "domain" → "decide" → "done"
  const [domainAnswer, setDomainAnswer] = useState(null);
  const [results, setResults] = useState({});          // { idStránky: výsledek }
  const [lockOpen, setLockOpen] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);

  const site = sites[index];
  const totalPoints = Object.values(results).reduce((sum, r) => sum + r.points, 0);

  // ===== Akce =====
  function start() {
    setPhase("practice");
    window.scrollTo(0, 0);
  }

  function pickDomain(i) {
    setDomainAnswer(checkDomain(site.parsed, i));
    setStep("decide");
  }

  // Tlačítko „Přihlásit“ přímo na stránce
  function pageLogin() {
    if (step === "decide") decide(true);
    else if (step === "domain") setShakeKey(k => k + 1); // nejdřív musí určit doménu
  }

  function decide(loggedIn) {
    const result = evaluateSite(site, domainAnswer.correct, loggedIn);
    const newResults = { ...results, [site.id]: result };
    setResults(newResults);
    setStep("done");
    window.scrollTo(0, 0);

    if (sites.every(s => newResults[s.id])) {
      const total = Object.values(newResults).reduce((s, r) => s + r.points, 0);
      saveModuleResult(MODULE_ID, total, MAX_POINTS);
    }
  }

  function next() {
    if (index === sites.length - 1) {
      saveModuleResult(MODULE_ID, totalPoints, MAX_POINTS);
      setPhase("results");
    } else {
      setIndex(index + 1);
      setStep("domain");
      setDomainAnswer(null);
      setShakeKey(0);
    }
    window.scrollTo(0, 0);
  }

  function retry() {
    setPhase("intro");
    setIndex(0);
    setStep("domain");
    setDomainAnswer(null);
    setResults({});
    setShakeKey(0);
    window.scrollTo(0, 0);
  }

  // ===== Vykreslení =====
  const topbar = <Topbar title="Falešné weby" icon="globe" score={totalPoints} />;

  if (phase === "intro") {
    return <>{topbar}<WebIntro onStart={start} /></>;
  }

  if (phase === "results") {
    const pct = Math.round((totalPoints / MAX_POINTS) * 100);
    const tier = resultTier(pct, { great: "Výborně, falešný web tě nenachytá!" });
    const domains = Object.values(results).filter(r => r.domainCorrect).length;
    const decisions = Object.values(results).filter(r => r.decisionCorrect).length;

    return (
      <>
        {topbar}
        <ResultsCard
          icon={tier.icon}
          title={tier.title}
          score={`${totalPoints} / ${MAX_POINTS} bodů`}
          text={`Správně jsi určil doménu u ${domains} z ${sites.length} stránek a správně ses rozhodl u ${decisions} z ${sites.length}. Další modul je odemčený!`}
          onRetry={retry}
        />
      </>
    );
  }

  const result = results[site.id];
  const https = site.parsed.protocol === "https";

  return (
    <>
      {topbar}

      <section className="container practice">
        <TaskPanel
          site={site}
          index={index}
          total={sites.length}
          step={step}
          domainAnswer={domainAnswer}
          result={result}
          shakeKey={shakeKey}
          onDecide={decide}
          onNext={next}
        />

        <Browser site={site} checking={step === "domain"} onPickDomain={pickDomain} onLock={() => setLockOpen(true)}>
          {step === "done"
            ? <Outcome site={site} loggedIn={result.loggedIn} userName={user.name} />
            : <SitePage page={site.page} onLogin={pageLogin} />}
        </Browser>
      </section>

      {/* Okno se zámkem (HTTPS) */}
      {lockOpen && (
        <Modal onClose={() => setLockOpen(false)}>
          {https ? (
            <>
              <h3 className="with-icon"><Icon name="lock" /> Spojení je šifrované</h3>
              <p>Certifikát byl vydán pro: {site.parsed.host}. Data mezi tebou a touto stránkou nikdo cestou nepřečte.</p>
              <p className="lock-warning">
                Pozor: zámek NEZNAMENÁ, že je stránka pravá! Říká jen, že spojení je šifrované.
                Podvodníci si HTTPS zařídí zdarma – vždy kontroluj doménu.
              </p>
            </>
          ) : (
            <>
              <h3 className="with-icon"><Icon name="alert" /> Spojení není zabezpečené</h3>
              <p>Stránka používá HTTP bez šifrování. Cokoliv sem napíšeš, může cestou někdo přečíst.</p>
              <p className="lock-warning">Na stránku bez HTTPS nikdy nezadávej hesla ani platební údaje.</p>
            </>
          )}
          <button className="btn btn-secondary" onClick={() => setLockOpen(false)}>Zavřít</button>
        </Modal>
      )}
    </>
  );
}
