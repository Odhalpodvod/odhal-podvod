import Icon from "../../components/Icon.jsx";
import ModuleTitle from "../../components/ModuleTitle.jsx";
import Rich from "../../components/Rich.jsx";
import { useT } from "../../hooks/useLanguage.js";

const TIP_ICONS = ["file", "alert", "refresh", "shield"];

export default function SouboryIntro({ onStart }) {
  const t = useT();

  return (
    <section className="container">
      <div className="card intro-card">
        <ModuleTitle icon="fileWarning">{t("soubory.introTitle")}</ModuleTitle>
        <p className="subtitle">{t("soubory.introText")}</p>

        <h2>{t("common.watchOut")}</h2>
        <ul className="tips">
          {t("soubory.tips").map((tip, i) => (
            <li key={i}><Icon name={TIP_ICONS[i]} /><span><Rich text={tip} /></span></li>
          ))}
        </ul>

        <h2>{t("common.howTo")}</h2>
        <ol className="steps">
          {t("soubory.steps").map((step, i) => <li key={i}><Rich text={step} /></li>)}
        </ol>

        <p className="scoring"><Rich text={t("common.scoringThree")} /></p>
        <button onClick={onStart} className="btn">{t("common.start")} <Icon name="arrowRight" /></button>
      </div>
    </section>
  );
}
