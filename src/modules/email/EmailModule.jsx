import { useMemo, useRef, useState } from "react";
import Topbar from "../../components/Topbar.jsx";
import Icon from "../../components/Icon.jsx";
import Modal from "../../components/Modal.jsx";
import ResultsCard from "../../components/ResultsCard.jsx";
import { useProgress } from "../../hooks/useProgress.js";
import { EMAILS } from "../../data/emails.js";
import { hostOf, resultTier } from "../../utils/results.js";
import { prepareEmail, maxPointsOf, evaluate } from "./emailLogic.js";
import EmailIntro from "./EmailIntro.jsx";
import MailList from "./MailList.jsx";
import MailView from "./MailView.jsx";

const MODULE_ID = "email";

export default function EmailModule() {
  const { user, saveModuleResult } = useProgress();

  // Připravená data (přepočítají se jen při změně jména)
  const emails = useMemo(() => EMAILS.map(e => prepareEmail(e, user.name)), [user.name]);
  const maxPoints = useMemo(() => maxPointsOf(emails), [emails]);

  // ===== Stav =====
  const [phase, setPhase] = useState("intro");     // "intro" → "inbox" → "results"
  const [currentId, setCurrentId] = useState(null);
  const [flags, setFlags] = useState({});           // { idEmailu: [id částí] }
  const [results, setResults] = useState({});       // { idEmailu: výsledek }
  const [modalLink, setModalLink] = useState(null); // otevřený odkaz v okně
  const [statusUrl, setStatusUrl] = useState(null); // adresa ve stavovém řádku (PC)
  const viewRef = useRef(null);

  const current = emails.find(e => e.id === currentId);
  const totalPoints = Object.values(results).reduce((sum, r) => sum + r.points, 0);

  function scrollTop() {
    setTimeout(() => {
      viewRef.current?.scrollTo(0, 0);
      window.scrollTo(0, 0);
    }, 0);
  }

  // ===== Akce =====
  function start() {
    setPhase("inbox");
    // Na širší obrazovce rovnou otevřeme první e-mail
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

    // Když je hotovo všechno, uložíme výsledek modulu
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

  // ===== Vykreslení =====
  const topbar = (
    <Topbar title="Podvodné e-maily" icon="mail" score={totalPoints} />
  );

  if (phase === "intro") {
    return <>{topbar}<EmailIntro onStart={start} /></>;
  }

  if (phase === "results") {
    const pct = Math.round((totalPoints / maxPoints) * 100);
    const tier = resultTier(pct, { great: "Výborně, podvodníci u tebe nemají šanci!" });
    const correctCount = emails.filter(e => results[e.id]?.correct).length;
    const found = Object.values(results).reduce((s, r) => s + r.found, 0);
    const clues = Object.values(results).reduce((s, r) => s + r.totalClues, 0);

    return (
      <>
        {topbar}
        <ResultsCard
          icon={tier.icon}
          title={tier.title}
          score={`${totalPoints} / ${maxPoints} bodů`}
          text={`Správně jsi rozhodl u ${correctCount} z ${emails.length} e-mailů a našel jsi ${found} z ${clues} varovných znaků. Další modul je odemčený!`}
          onRetry={retry}
        />
      </>
    );
  }

  const flaggedNow = current ? flags[current.id] || [] : [];
  const modalFlagged = modalLink ? (flags[modalLink.emailId] || []).includes(modalLink.seg.id) : false;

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

      {/* Okno s adresou odkazu */}
      {modalLink && (
        <Modal onClose={() => setModalLink(null)}>
          <h3 className="with-icon"><Icon name="link" /> Kam vede tento odkaz?</h3>
          <p className="modal-label">Text odkazu v e-mailu:</p>
          <p className="modal-url">{modalLink.seg.text}</p>
          <p className="modal-label">Skutečná adresa:</p>
          <p className="modal-url">{modalLink.seg.url}</p>
          <p className="modal-domain">Doména: <strong>{hostOf(modalLink.seg.url)}</strong></p>
          <div className="modal-actions">
            {!results[modalLink.emailId] && (
              <button
                className="btn btn-danger"
                onClick={() => { toggleFlag(modalLink.emailId, modalLink.seg.id); setModalLink(null); }}
              >
                {modalFlagged ? "Zrušit označení" : <><Icon name="flag" /> Označit jako podezřelé</>}
              </button>
            )}
            <button className="btn btn-secondary" onClick={() => setModalLink(null)}>Zavřít</button>
          </div>
          <p className="modal-note">
            Tip: na mobilu se skutečná adresa zobrazí, když na odkaz podržíš prst. V simulaci se nic neotevře.
          </p>
        </Modal>
      )}

      {/* Stavový řádek (jako v prohlížeči při najetí na odkaz) */}
      {statusUrl && <div className="status-bar">{statusUrl}</div>}
    </>
  );
}
