import Icon from "../../components/Icon.jsx";
import ModuleTitle from "../../components/ModuleTitle.jsx";
import Rich from "../../components/Rich.jsx";
import { useLanguage } from "../../hooks/useLanguage.js";

const TIP_ICONS = ["user", "clock", "link", "paperclip", "help"];

export default function EmailIntro({ onStart }) {
  const { t, content } = useLanguage();

  return (
    <section className="container">
      <div className="card intro-card">
        <ModuleTitle icon="mail">{t("email.introTitle")}</ModuleTitle>
        <p className="subtitle">{t("email.introText")}</p>

        <h2>{t("common.watchOut")}</h2>
        <ul className="tips">
          {t("email.tips").map((tip, i) => (
            <li key={i}><Icon name={TIP_ICONS[i]} /><span><Rich text={tip} /></span></li>
          ))}
        </ul>

        <h2>{t("common.howTo")}</h2>
        <ol className="steps">
          <li><Rich text={t("email.step1")} /></li>
          <li>
            <span className="only-hover">{t("email.step2Hover")}</span>
            <span className="only-touch">{t("email.step2Touch")}</span>{t("email.step2Rest")}
          </li>
          <li><Rich text={t("email.step3")} /></li>
        </ol>

        <div className="scenario">
          <strong>{t("email.scenarioLabel")}</strong> <Rich text={content.EMAIL_SCENARIO} />
        </div>

        <p className="scoring"><Rich text={t("email.scoring")} /></p>

        <button onClick={onStart} className="btn">{t("email.openInbox")} <Icon name="arrowRight" /></button>
      </div>
    </section>
  );
}
