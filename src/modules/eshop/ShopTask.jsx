import Icon from "../../components/Icon.jsx";
import { SIGNALS, SECTIONS } from "../../data/eshopy.js";

const MIN_OPENED = 2;

// Panel s úkolem vedle e-shopu
export default function ShopTask({
  shop, index, total, step, opened, selected, result,
  onDecide, onToggleSignal, onConfirmSignals, onNext
}) {
  const isLast = index === total - 1;
  const canDecide = opened.length >= MIN_OPENED;

  return (
    <aside className="task-panel">
      <div className="site-progress">Obchod {index + 1} z {total}</div>
      <div className="site-context">{shop.context}</div>

      <div className="task">
        {step === "inspect" && (
          <>
            <h3><span className="step-num">1</span> Prověř obchod</h3>
            <p>Na stránce obchodu otevři aspoň {MIN_OPENED} části a zjisti, komu vlastně platíš.</p>
            <ul className="inspect-list">
              {SECTIONS.map(s => (
                <li key={s.id} className={opened.includes(s.id) ? "ok" : ""}>
                  <Icon name={opened.includes(s.id) ? "checkCircle" : "minus"} /> {s.label}
                </li>
              ))}
            </ul>

            <h3><span className="step-num">2</span> Koupíš tady?</h3>
            {!canDecide && <p className="task-tip">Nejdřív prověř aspoň {MIN_OPENED} části obchodu.</p>}
            <div className="decision">
              <button className="btn btn-safe" disabled={!canDecide} onClick={() => onDecide(true)}>
                <Icon name="cart" /> Koupit
              </button>
              <button className="btn btn-danger" disabled={!canDecide} onClick={() => onDecide(false)}>
                <Icon name="x" /> Nekoupit – nevěřím tomu
              </button>
            </div>
          </>
        )}

        {step === "signals" && (
          <>
            <h3><span className="step-num">3</span> Co tě varovalo?</h3>
            <p>Označ všechny varovné signály, které jsi na obchodu našel.</p>
            <div className="signal-list">
              {SIGNALS.map(s => (
                <label key={s.id} className={"signal" + (selected.includes(s.id) ? " checked" : "")}>
                  <input
                    type="checkbox"
                    checked={selected.includes(s.id)}
                    onChange={() => onToggleSignal(s.id)}
                  />
                  {s.label}
                </label>
              ))}
            </div>
            <button className="btn" onClick={onConfirmSignals}>Potvrdit</button>
          </>
        )}

        {step === "done" && (
          <>
            <div className={"task-result " + (result.decisionCorrect ? "ok" : "bad")}>
              <h3 className="with-icon">
                <Icon name={result.decisionCorrect ? "checkCircle" : "xCircle"} /> {resultTitle(shop, result)}
              </h3>
              <p className="fb-points">Získáno: +{result.points} b.</p>
              <p>{shop.explanation}</p>
            </div>

            {shop.fake && (
              <ul className="signal-review">
                {SIGNALS.map(s => {
                  const isFlag = shop.flags.includes(s.id);
                  const picked = result.selected.includes(s.id);
                  if (!isFlag && !picked) return null;
                  let cls = "missed", label = "přehlédl jsi";
                  if (isFlag && picked) { cls = "found"; label = "našel jsi"; }
                  if (!isFlag && picked) { cls = "wrong"; label = "tady to nebyl problém"; }
                  if (result.bought) { cls = "missed"; label = "varovný signál"; }
                  return <li key={s.id} className={cls}><strong>{s.label}</strong> – {label}</li>;
                })}
              </ul>
            )}

            <button className="btn" onClick={onNext}>
              {isLast ? "Zobrazit výsledky" : <>Další obchod <Icon name="arrowRight" /></>}
            </button>
          </>
        )}
      </div>
    </aside>
  );
}

function resultTitle(shop, result) {
  if (shop.fake) {
    return result.bought
      ? "Naletěl jsi – peníze jsou pryč a zboží nepřijde."
      : "Správně, tohle je podvodný obchod.";
  }
  return result.bought
    ? "Správně, obchod je důvěryhodný."
    : "Tenhle obchod byl ve skutečnosti v pořádku.";
}
