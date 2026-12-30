import { useMemo, useState } from "react";
import Topbar from "../../components/Topbar.jsx";
import Icon from "../../components/Icon.jsx";
import Modal from "../../components/Modal.jsx";
import ResultsCard from "../../components/ResultsCard.jsx";
import { useProgress } from "../../hooks/useProgress.js";
import { useLanguage } from "../../hooks/useLanguage.js";
import { resultTier } from "../../utils/results.js";
import { parseUrl, checkDomain, evaluateSite } from "./webLogic.js";
import WebIntro from "./WebIntro.jsx";
import Browser from "./Browser.jsx";
import SitePage from "./SitePage.jsx";
import Outcome from "./Outcome.jsx";
import TaskPanel from "./TaskPanel.jsx";

const MODULE_ID = "web";

export default function WebModule() {
  const { user, saveModuleResult } = useProgress();
  const { t, content } = useLanguage();
  const { SITES } = content;
  const sites = useMemo(() => SITES.map(s => ({ ...s, parsed: parseUrl(s.url) })), [SITES]);
  const MAX_POINTS = sites.length * 3;

  const [phase, setPhase] = useState("intro");
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState("domain");
  const [domainPick, setDomainPick] = useState(null);
  const [results, setResults] = useState({});
  const [lockOpen, setLockOpen] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);

  const site = sites[index];
  const domainAnswer = domainPick === null ? null : checkDomain(site.parsed, domainPick);
  const totalPoints = Object.values(results).reduce((sum, r) => sum + r.points, 0);

  function start() {
    setPhase("practice");
    window.scrollTo(0, 0);
  }

  function pickDomain(i) {
    setDomainPick(i);
    setStep("decide");
  }

  function pageLogin() {
    if (step === "decide") decide(true);
    else if (step === "domain") setShakeKey(k => k + 1);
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
      setDomainPick(null);
      setShakeKey(0);
    }
    window.scrollTo(0, 0);
  }

  function retry() {
    setPhase("intro");
    setIndex(0);
    setStep("domain");
    setDomainPick(null);
    setResults({});
    setShakeKey(0);
    window.scrollTo(0, 0);
  }

  const topbar = <Topbar title={t("modules.web.title")} icon="globe" score={totalPoints} />;

  if (phase === "intro") {
    return <>{topbar}<WebIntro onStart={start} /></>;
  }

  if (phase === "results") {
    const pct = Math.round((totalPoints / MAX_POINTS) * 100);
    const tier = resultTier(pct, t("web.great"), t);
    const domains = Object.values(results).filter(r => r.domainCorrect).length;
    const decisions = Object.values(results).filter(r => r.decisionCorrect).length;

    return (
      <>
        {topbar}
        <ResultsCard
          icon={tier.icon}
          title={tier.title}
          score={t("common.scoreOf", { score: totalPoints, max: MAX_POINTS, count: MAX_POINTS })}
          text={t("web.resultText", { domains, decisions, total: sites.length })}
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

      {lockOpen && (
        <Modal onClose={() => setLockOpen(false)}>
          {https ? (
            <>
              <h3 className="with-icon"><Icon name="lock" /> {t("web.secureTitle")}</h3>
              <p>{t("web.secureText", { host: site.parsed.host })}</p>
              <p className="lock-warning">{t("web.secureWarning")}</p>
            </>
          ) : (
            <>
              <h3 className="with-icon"><Icon name="alert" /> {t("web.insecureTitle")}</h3>
              <p>{t("web.insecureText")}</p>
              <p className="lock-warning">{t("web.insecureWarning")}</p>
            </>
          )}
          <button className="btn btn-secondary" onClick={() => setLockOpen(false)}>{t("common.close")}</button>
        </Modal>
      )}
    </>
  );
}
