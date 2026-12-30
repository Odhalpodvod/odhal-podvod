import Icon from "../../components/Icon.jsx";
import { useLanguage } from "../../hooks/useLanguage.js";

const MIN_OPENED = 2;

export default function ShopTask({
  shop, index, total, step, opened, selected, result,
  onDecide, onToggleSignal, onConfirmSignals, onNext
}) {
  const { t, content } = useLanguage();
  const { SIGNALS, SECTIONS } = content;
  const isLast = index === total - 1;
  const canDecide = opened.length >= MIN_OPENED;

  return (
    <aside className="task-panel">
      <div className="site-progress">{t("eshop.shopOf", { n: index + 1, total })}</div>
      <div className="site-context">{shop.context}</div>

      <div className="task">
        {step === "inspect" && (
          <>
            <h3><span className="step-num">1</span> {t("eshop.inspectTitle")}</h3>
            <p>{t("eshop.inspectText", { count: MIN_OPENED })}</p>
            <ul className="inspect-list">
              {SECTIONS.map(s => (
                <li key={s.id} className={opened.includes(s.id) ? "ok" : ""}>
                  <Icon name={opened.includes(s.id) ? "checkCircle" : "minus"} /> {s.label}
                </li>
              ))}
            </ul>

            <h3><span className="step-num">2</span> {t("eshop.decideTitle")}</h3>
            {!canDecide && <p className="task-tip">{t("eshop.inspectFirst", { count: MIN_OPENED })}</p>}
            <div className="decision">
              <button className="btn btn-safe" disabled={!canDecide} onClick={() => onDecide(true)}>
                <Icon name="cart" /> {t("eshop.buy")}
              </button>
              <button className="btn btn-danger" disabled={!canDecide} onClick={() => onDecide(false)}>
                <Icon name="x" /> {t("eshop.dontBuy")}
              </button>
            </div>
          </>
        )}

        {step === "signals" && (
          <>
            <h3><span className="step-num">3</span> {t("eshop.signalsTitle")}</h3>
            <p>{t("eshop.signalsText")}</p>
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
            <button className="btn" onClick={onConfirmSignals}>{t("eshop.confirm")}</button>
          </>
        )}

        {step === "done" && (
          <>
            <div className={"task-result " + (result.decisionCorrect ? "ok" : "bad")}>
              <h3 className="with-icon">
                <Icon name={result.decisionCorrect ? "checkCircle" : "xCircle"} /> {resultTitle(shop, result, t)}
              </h3>
              <p className="fb-points">{t("common.gained", { count: result.points })}</p>
              <p>{shop.explanation}</p>
            </div>

            {shop.fake && (
              <ul className="signal-review">
                {SIGNALS.map(s => {
                  const isFlag = shop.flags.includes(s.id);
                  const picked = result.selected.includes(s.id);
                  if (!isFlag && !picked) return null;
                  let cls = "missed", label = t("eshop.signalMissed");
                  if (isFlag && picked) { cls = "found"; label = t("eshop.signalFound"); }
                  if (!isFlag && picked) { cls = "wrong"; label = t("eshop.signalWrong"); }
                  if (result.bought) { cls = "missed"; label = t("eshop.signalWarning"); }
                  return <li key={s.id} className={cls}><strong>{s.label}</strong> – {label}</li>;
                })}
              </ul>
            )}

            <button className="btn" onClick={onNext}>
              {isLast ? t("common.showResults") : <>{t("eshop.nextShop")} <Icon name="arrowRight" /></>}
            </button>
          </>
        )}
      </div>
    </aside>
  );
}

function resultTitle(shop, result, t) {
  if (shop.fake) return result.bought ? t("eshop.titleFakeBought") : t("eshop.titleFakeOk");
  return result.bought ? t("eshop.titleRealOk") : t("eshop.titleRealBad");
}
