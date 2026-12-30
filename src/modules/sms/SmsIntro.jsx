import Icon from "../../components/Icon.jsx";
import ModuleTitle from "../../components/ModuleTitle.jsx";
import Rich from "../../components/Rich.jsx";
import { useT } from "../../hooks/useLanguage.js";

const TIP_ICONS = ["help", "link", "clock", "creditCard", "gift"];

export default function SmsIntro({ onStart }) {
  const t = useT();

  return (
    <section className="container">
      <div className="card intro-card">
        <ModuleTitle icon="message">{t("sms.introTitle")}</ModuleTitle>
        <p className="subtitle">{t("sms.introText")}</p>

        <h2>{t("common.watchOut")}</h2>
        <ul className="tips">
          {t("sms.tips").map((tip, i) => (
            <li key={i}><Icon name={TIP_ICONS[i]} /><span><Rich text={tip} /></span></li>
          ))}
        </ul>

        <div className="scenario">
          <strong>{t("common.goldenRule")}</strong> <Rich text={t("sms.goldenRule")} />
        </div>

        <h2>{t("common.howTo")}</h2>
        <ol className="steps">
          <li>{t("sms.step1")}</li>
          <li>
            <span className="only-hover">{t("sms.step2Hover")}</span><span className="only-touch">{t("sms.step2Touch")}</span>{t("sms.step2Rest")}
          </li>
          <li>{t("sms.step3")}</li>
        </ol>

        <p className="scoring"><Rich text={t("common.scoringThree")} /></p>
        <button onClick={onStart} className="btn">{t("sms.turnOn")} <Icon name="arrowRight" /></button>
      </div>
    </section>
  );
}
