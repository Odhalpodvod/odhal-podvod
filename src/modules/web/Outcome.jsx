import Icon from "../../components/Icon.jsx";
import { useT } from "../../hooks/useLanguage.js";

export default function Outcome({ site, loggedIn, userName }) {
  const t = useT();

  if (site.fake && loggedIn) {
    return (
      <div className="outcome outcome-hacked">
        <div className="outcome-icon"><Icon name="alert" /></div>
        <h2>{t("web.hackedTitle")}</h2>
        <p>{t("web.hackedText", { domain: site.parsed.mainDomain })}</p>
        <p className="outcome-sub">{t("web.hackedKnows")}</p>
        <ul className="stolen-list">
          {site.page.fields.map(f => <li key={f.label}><Icon name="unlock" /> {f.label}</li>)}
        </ul>
        <p className="outcome-sub">{t("web.hackedAdvice")}</p>
      </div>
    );
  }

  if (site.fake && !loggedIn) {
    return (
      <div className="outcome outcome-safe">
        <div className="outcome-icon"><Icon name="shieldCheck" /></div>
        <h2>{t("web.leftTitle")}</h2>
        <p>{t("web.leftText")}</p>
      </div>
    );
  }

  if (loggedIn) {
    return (
      <div className="outcome outcome-safe">
        <div className="outcome-icon"><Icon name="checkCircle" /></div>
        <h2>{t("web.loggedTitle")}</h2>
        <p>{t("web.loggedText", { name: userName })}</p>
      </div>
    );
  }

  return (
    <div className="outcome outcome-neutral">
      <div className="outcome-icon"><Icon name="info" /></div>
      <h2>{t("web.realLeftTitle")}</h2>
      <p>{t("web.realLeftText")}</p>
    </div>
  );
}
