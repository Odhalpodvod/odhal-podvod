import Icon from "../../components/Icon.jsx";
import ModuleTitle from "../../components/ModuleTitle.jsx";
import Rich from "../../components/Rich.jsx";
import { useLanguage } from "../../hooks/useLanguage.js";

const TIP_ICONS = ["listChecks", "refresh", "key", "users", "smartphone"];

export default function HeslaIntro({ onStart }) {
  const { t, content } = useLanguage();

  return (
    <section className="container">
      <div className="card intro-card">
        <ModuleTitle icon="key">{t("hesla.introTitle")}</ModuleTitle>
        <p className="subtitle">{t("hesla.introText")}</p>

        <h2>{t("hesla.strongTitle")}</h2>
        <ul className="tips">
          {t("hesla.tips").map((tip, i) => (
            <li key={i}>
              <Icon name={TIP_ICONS[i]} />
              <span><Rich text={tip.replace("{phrase}", content.PHRASE_EXAMPLE)} /></span>
            </li>
          ))}
        </ul>

        <h2>{t("hesla.whatAwaits")}</h2>
        <ol className="steps">
          {t("hesla.steps").map((step, i) => <li key={i}><Rich text={step} /></li>)}
        </ol>

        <p className="scoring"><Rich text={t("hesla.scoring")} /></p>
        <button onClick={onStart} className="btn">{t("hesla.toLab")} <Icon name="arrowRight" /></button>
      </div>
    </section>
  );
}
