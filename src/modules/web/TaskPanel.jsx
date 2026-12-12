import Icon from "../../components/Icon.jsx";

// Panel s úkolem vedle prohlížeče
export default function TaskPanel({ site, index, total, step, domainAnswer, result, shakeKey, onDecide, onNext }) {
  const isLast = index === total - 1;

  return (
    <aside className="task-panel">
      <div className="site-progress">Stránka {index + 1} z {total}</div>
      <div className="site-context">{site.context}</div>

      {/* key se mění při „zatřesení“ → animace se spustí znovu */}
      <div className={"task" + (shakeKey > 0 ? " shake" : "")} key={shakeKey}>
        {step === "domain" && (
          <>
            <h3><span className="step-num">1</span> Komu stránka opravdu patří?</h3>
            <p>Klikni v adresním řádku na hlavní doménu – část, která určuje skutečného majitele stránky.</p>
            <p className="task-tip">Tip: najdi první lomítko „/“ a čti doleva. Klikni taky na zámek a zjisti, co znamená.</p>
          </>
        )}

        {step === "decide" && (
          <>
            <div className={"domain-feedback " + (domainAnswer.correct ? "ok" : "bad")}>
              <Icon name={domainAnswer.correct ? "checkCircle" : "xCircle"} />
              <span>{domainAnswer.msg}</span>
            </div>
            <h3><span className="step-num">2</span> Zadáš na této stránce své údaje?</h3>
            <p className="task-tip">Vzpomeň si, jak ses sem dostal, a podívej se na doménu.</p>
            <div className="decision">
              <button className="btn btn-safe" onClick={() => onDecide(true)}><Icon name="unlock" /> Ano, přihlásit se</button>
              <button className="btn btn-danger" onClick={() => onDecide(false)}><Icon name="logout" /> Ne, odejít – je to podvod</button>
            </div>
          </>
        )}

        {step === "done" && (
          <>
            <div className={"task-result " + (result.decisionCorrect ? "ok" : "bad")}>
              <h3 className="with-icon">
                <Icon name={result.decisionCorrect ? "checkCircle" : "xCircle"} /> {resultTitle(site, result)}
              </h3>
              <p className="fb-points">
                Získáno: +{result.points} b. · Doména: {result.domainCorrect ? "správně" : "špatně"} ·
                Rozhodnutí: {result.decisionCorrect ? "správně" : "špatně"}
              </p>
              <p>{site.explanation}</p>
            </div>
            <button className="btn" onClick={onNext}>
              {isLast ? "Zobrazit výsledky" : <>Další stránka <Icon name="arrowRight" /></>}
            </button>
          </>
        )}
      </div>
    </aside>
  );
}

function resultTitle(site, result) {
  if (site.fake) return result.decisionCorrect ? "Správně, byla to falešná stránka." : "Naletěl jsi – stránka byla falešná.";
  return result.decisionCorrect ? "Správně, stránka byla pravá." : "Tahle stránka byla ve skutečnosti pravá.";
}
