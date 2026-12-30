import Icon from "../../components/Icon.jsx";
import { useT } from "../../hooks/useLanguage.js";
import { domainMessage } from "./webLogic.js";

export default function TaskPanel({ site, index, total, step, domainAnswer, result, shakeKey, onDecide, onNext }) {
  const t = useT();
  const isLast = index === total - 1;

  return (
    <aside className="task-panel">
      <div className="site-progress">{t("web.siteOf", { n: index + 1, total })}</div>
      <div className="site-context">{site.context}</div>

      <div className={"task" + (shakeKey > 0 ? " shake" : "")} key={shakeKey}>
        {step === "domain" && (
          <>
            <h3><span className="step-num">1</span> {t("web.step1Title")}</h3>
            <p>{t("web.step1Text")}</p>
            <p className="task-tip">{t("web.step1Tip")}</p>
          </>
        )}

        {step === "decide" && (
          <>
            <div className={"domain-feedback " + (domainAnswer.correct ? "ok" : "bad")}>
              <Icon name={domainAnswer.correct ? "checkCircle" : "xCircle"} />
              <span>{domainMessage(domainAnswer, t)}</span>
            </div>
            <h3><span className="step-num">2</span> {t("web.step2Title")}</h3>
            <p className="task-tip">{t("web.step2Tip")}</p>
            <div className="decision">
              <button className="btn btn-safe" onClick={() => onDecide(true)}><Icon name="unlock" /> {t("web.login")}</button>
              <button className="btn btn-danger" onClick={() => onDecide(false)}><Icon name="logout" /> {t("web.leave")}</button>
            </div>
          </>
        )}

        {step === "done" && (
          <>
            <div className={"task-result " + (result.decisionCorrect ? "ok" : "bad")}>
              <h3 className="with-icon">
                <Icon name={result.decisionCorrect ? "checkCircle" : "xCircle"} /> {resultTitle(site, result, t)}
              </h3>
              <p className="fb-points">
                {t("web.resultPoints", {
                  points: result.points,
                  domain: result.domainCorrect ? t("common.correct") : t("common.wrong"),
                  decision: result.decisionCorrect ? t("common.correct") : t("common.wrong")
                })}
              </p>
              <p>{site.explanation}</p>
            </div>
            <button className="btn" onClick={onNext}>
              {isLast ? t("common.showResults") : <>{t("web.nextSite")} <Icon name="arrowRight" /></>}
            </button>
          </>
        )}
      </div>
    </aside>
  );
}

function resultTitle(site, result, t) {
  if (site.fake) return result.decisionCorrect ? t("web.titleFakeOk") : t("web.titleFakeBad");
  return result.decisionCorrect ? t("web.titleRealOk") : t("web.titleRealBad");
}
