import Icon from "../../components/Icon.jsx";
import ModuleTitle from "../../components/ModuleTitle.jsx";
import Rich from "../../components/Rich.jsx";
import { useT } from "../../hooks/useLanguage.js";

export default function FinalIntro({ total, pass, hasCertificate, onStart, onShowCert }) {
  const t = useT();

  return (
    <section className="container">
      <div className="card intro-card">
        <ModuleTitle icon="briefcase">{t("modules.final.title")}</ModuleTitle>
        <p className="subtitle">{t("final.introText")}</p>

        <h2>{t("final.rules")}</h2>
        <ul className="tips">
          <li><Icon name="listChecks" /><span><Rich text={t("final.ruleTasks", { total })} /></span></li>
          <li><Icon name="clock" /><span><Rich text={t("final.ruleTime")} /></span></li>
          <li><Icon name="star" /><span><Rich text={t("final.rulePoints")} /></span></li>
          <li><Icon name="award" /><span><Rich text={t("final.ruleCert", { pass, total })} /></span></li>
          <li className="only-hover"><Icon name="monitor" /><span><Rich text={t("final.ruleKeys")} /></span></li>
        </ul>

        <div className="intro-actions">
          <button className="btn" onClick={onStart}>{t("final.startDay")} <Icon name="arrowRight" /></button>
          {hasCertificate && (
            <button className="btn btn-secondary" onClick={onShowCert}><Icon name="award" /> {t("final.showCert")}</button>
          )}
        </div>
      </div>
    </section>
  );
}
