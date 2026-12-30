import Icon from "../../components/Icon.jsx";
import ModuleTitle from "../../components/ModuleTitle.jsx";
import Rich from "../../components/Rich.jsx";
import { useT } from "../../hooks/useLanguage.js";

const TIP_ICONS = ["phone", "key", "monitor", "users", "qr"];

export default function HovoryIntro({ onStart }) {
  const t = useT();

  return (
    <section className="container">
      <div className="card intro-card">
        <ModuleTitle icon="phone">{t("hovory.introTitle")}</ModuleTitle>
        <p className="subtitle">{t("hovory.introText")}</p>

        <h2>{t("common.watchOut")}</h2>
        <ul className="tips">
          {t("hovory.tips").map((tip, i) => (
            <li key={i}><Icon name={TIP_ICONS[i]} /><span><Rich text={tip} /></span></li>
          ))}
        </ul>

        <div className="scenario">
          <strong>{t("common.goldenRule")}</strong> <Rich text={t("hovory.goldenRule")} />
        </div>

        <h2>{t("common.howTo")}</h2>
        <ol className="steps">
          {t("hovory.steps").map((step, i) => <li key={i}><Rich text={step} /></li>)}
        </ol>

        <p className="scoring"><Rich text={t("common.scoringThree")} /></p>
        <button onClick={onStart} className="btn">{t("common.start")} <Icon name="arrowRight" /></button>
      </div>
    </section>
  );
}
