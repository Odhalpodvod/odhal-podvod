import { useMemo, useRef, useState } from "react";
import Topbar from "../../components/Topbar.jsx";
import Icon from "../../components/Icon.jsx";
import Modal from "../../components/Modal.jsx";
import ResultsCard from "../../components/ResultsCard.jsx";
import { useProgress } from "../../hooks/useProgress.js";
import { useLanguage } from "../../hooks/useLanguage.js";
import { hostOf, resultTier } from "../../utils/results.js";
import { prepareEmail, maxPointsOf, evaluate } from "./emailLogic.js";
import EmailIntro from "./EmailIntro.jsx";
import MailList from "./MailList.jsx";
import MailView from "./MailView.jsx";

const MODULE_ID = "email";

export default function EmailModule() {
  const { user, saveModuleResult } = useProgress();
  const { t, content } = useLanguage();
  const { EMAILS } = content;

  const emails = useMemo(() => EMAILS.map(e => prepareEmail(e, user.name)), [EMAILS, user.name]);
  const maxPoints = useMemo(() => maxPointsOf(emails), [emails]);

  const [phase, setPhase] = useState("intro");
  const [currentId, setCurrentId] = useState(null);
  const [flags, setFlags] = useState({});
  const [results, setResults] = useState({});
  const [modalLink, setModalLink] = useState(null);
  const [statusUrl, setStatusUrl] = useState(null);
  const viewRef = useRef(null);

  const current = emails.find(e => e.id === currentId);
  const totalPoints = Object.values(results).reduce((sum, r) => sum + r.points, 0);

  function scrollTop() {
    setTimeout(() => {
      viewRef.current?.scrollTo(0, 0);
      window.scrollTo(0, 0);
    }, 0);
  }

  function start() {
    setPhase("inbox");
    if (window.matchMedia("(min-width: 801px)").matches) setCurrentId(emails[0].id);
  }

  function openEmail(id) {
    setCurrentId(id);
    setStatusUrl(null);
    scrollTop();
  }

  function closeEmail() {
    setCurrentId(null);
    setStatusUrl(null);
  }

  function toggleFlag(emailId, segId) {
    setFlags(prev => {
      const list = prev[emailId] || [];
      const next = list.includes(segId) ? list.filter(x => x !== segId) : [...list, segId];
      return { ...prev, [emailId]: next };
    });
  }

  function decide(saysPhishing) {
    const result = evaluate(current, flags[current.id] || [], saysPhishing);
    const newResults = { ...results, [current.id]: result };
    setResults(newResults);
    setStatusUrl(null);
    scrollTop();

    if (emails.every(e => newResults[e.id])) {
      const total = Object.values(newResults).reduce((s, r) => s + r.points, 0);
      saveModuleResult(MODULE_ID, total, maxPoints);
    }
  }

  function nextUnanswered() {
    const idx = emails.findIndex(e => e.id === currentId);
    for (let i = 1; i <= emails.length; i++) {
      const e = emails[(idx + i) % emails.length];
      if (!results[e.id]) return e;
    }
    return null;
  }

  function goNext() {
    const next = nextUnanswered();
    if (next) openEmail(next.id);
    else showResults();
  }

  function showResults() {
    saveModuleResult(MODULE_ID, totalPoints, maxPoints);
    setStatusUrl(null);
    setPhase("results");
    window.scrollTo(0, 0);
  }

  function retry() {
    setPhase("intro");
    setCurrentId(null);
    setFlags({});
    setResults({});
    window.scrollTo(0, 0);
  }

  const topbar = (
    <Topbar title={t("modules.email.title")} icon="mail" score={totalPoints} />
  );

  if (phase === "intro") {
    return <>{topbar}<EmailIntro onStart={start} /></>;
  }

  if (phase === "results") {
    const pct = Math.round((totalPoints / maxPoints) * 100);
    const tier = resultTier(pct, t("email.great"), t);
    const correctCount = emails.filter(e => results[e.id]?.correct).length;
    const found = Object.values(results).reduce((s, r) => s + r.found, 0);
    const clues = Object.values(results).reduce((s, r) => s + r.totalClues, 0);

    return (
      <>
        {topbar}
        <ResultsCard
          icon={tier.icon}
          title={tier.title}
          score={t("common.scoreOf", { score: totalPoints, max: maxPoints, count: maxPoints })}
          text={t("email.resultText", { correct: correctCount, total: emails.length, found, clues })}
          onRetry={retry}
        />
      </>
    );
  }

  const flaggedNow = current ? flags[current.id] || [] : [];
  const modalFlagged = modalLink ? (flags[modalLink.emailId] || []).includes(modalLink.seg.id) : false;
  const modalSeg = modalLink
    ? emails.find(e => e.id === modalLink.emailId)?.segments.find(s => s.id === modalLink.seg.id) ?? modalLink.seg
    : null;

  return (
    <>
      {topbar}

      <section className={"inbox" + (currentId ? " show-detail" : "")}>
        <MailList emails={emails} results={results} currentId={currentId} onOpen={openEmail} />
        <MailView
          email={current}
          result={current ? results[current.id] : null}
          flagged={flaggedNow}
          viewRef={viewRef}
          onToggle={segId => toggleFlag(current.id, segId)}
          onOpenLink={seg => { setStatusUrl(null); setModalLink({ seg, emailId: current.id }); }}
          onHover={setStatusUrl}
          onDecide={decide}
          onBack={closeEmail}
          onNext={goNext}
          hasNext={Boolean(nextUnanswered())}
        />
      </section>

      {modalLink && (
        <Modal onClose={() => setModalLink(null)}>
          <h3 className="with-icon"><Icon name="link" /> {t("email.linkModalTitle")}</h3>
          <p className="modal-label">{t("email.linkText")}</p>
          <p className="modal-url">{modalSeg.text}</p>
          <p className="modal-label">{t("email.realAddress")}</p>
          <p className="modal-url">{modalSeg.url}</p>
          <p className="modal-domain">{t("email.domain")} <strong>{hostOf(modalSeg.url)}</strong></p>
          <div className="modal-actions">
            {!results[modalLink.emailId] && (
              <button
                className="btn btn-danger"
                onClick={() => { toggleFlag(modalLink.emailId, modalLink.seg.id); setModalLink(null); }}
              >
                {modalFlagged ? t("email.unflag") : <><Icon name="flag" /> {t("email.flag")}</>}
              </button>
            )}
            <button className="btn btn-secondary" onClick={() => setModalLink(null)}>{t("common.close")}</button>
          </div>
          <p className="modal-note">{t("email.linkTip")}</p>
        </Modal>
      )}

      {statusUrl && <div className="status-bar">{statusUrl}</div>}
    </>
  );
}
