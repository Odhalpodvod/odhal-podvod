import Icon from "../../components/Icon.jsx";
import ModuleTitle from "../../components/ModuleTitle.jsx";
import Rich from "../../components/Rich.jsx";
import { useT } from "../../hooks/useLanguage.js";

const TIP_ICONS = ["target", "users", "creditCard", "star", "clock"];

export default function EshopIntro({ onStart }) {
  const t = useT();

  return (
    <section className="container">
      <div className="card intro-card">
        <ModuleTitle icon="cart">{t("eshop.introTitle")}</ModuleTitle>
        <p className="subtitle">{t("eshop.introText")}</p>

        <h2>{t("eshop.checkTitle")}</h2>
        <ul className="tips">
          {t("eshop.tips").map((tip, i) => (
            <li key={i}><Icon name={TIP_ICONS[i]} /><span><Rich text={tip} /></span></li>
          ))}
        </ul>

        <h2>{t("common.howTo")}</h2>
        <ol className="steps">
          {t("eshop.steps").map((step, i) => <li key={i}><Rich text={step} /></li>)}
        </ol>

        <p className="scoring"><Rich text={t("eshop.scoring")} /></p>
        <button onClick={onStart} className="btn">{t("eshop.startShopping")} <Icon name="arrowRight" /></button>
      </div>
    </section>
  );
}
