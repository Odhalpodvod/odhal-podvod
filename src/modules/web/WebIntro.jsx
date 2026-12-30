import Icon from "../../components/Icon.jsx";
import ModuleTitle from "../../components/ModuleTitle.jsx";
import Rich from "../../components/Rich.jsx";
import { useLanguage } from "../../hooks/useLanguage.js";

export default function WebIntro({ onStart }) {
  const { t, content } = useLanguage();
  const w = content.WEB_INTRO;

  return (
    <section className="container">
      <div className="card intro-card">
        <ModuleTitle icon="globe">{t("web.introTitle")}</ModuleTitle>
        <p className="subtitle"><Rich text={t("web.introText")} /></p>

        <h2>{t("web.howToRead")}</h2>
        <div className="url-anatomy">
          <span className="ua-proto">https://</span>
          <span className="ua-sub">www.</span>
          <span className="ua-main">{w.main}</span>
          <span className="ua-path">{w.path}</span>
        </div>
        <div className="ua-legend">
          <span><i className="proto"></i>{t("web.legendProto")}</span>
          <span><i className="sub"></i>{t("web.legendSub")}</span>
          <span><i className="main"></i>{t("web.legendMain")}</span>
          <span><i className="path"></i>{t("web.legendPath")}</span>
        </div>
        <p><Rich text={t("web.mainRule", { tlds: w.tlds })} /></p>

        <h2>{t("web.tricks")}</h2>
        <ul className="tips">
          <li><Icon name="globe" /><span><Rich text={t("web.trickSub", { fakeUrl: w.fakeUrl, fakeOwner: w.fakeOwner })} /></span></li>
          <li><Icon name="search" /><span><Rich text={t("web.trickTypo", { typo1: w.typo1, typo2: w.typo2 })} /></span></li>
          <li><Icon name="lock" /><span><Rich text={t("web.trickLock")} /></span></li>
          <li><Icon name="monitor" /><span><Rich text={t("web.trickLook")} /></span></li>
        </ul>

        <h2>{t("common.howTo")}</h2>
        <ol className="steps">
          <li>{t("web.step1")}</li>
          <li><Rich text={t("web.step2")} /></li>
          <li><Rich text={t("web.step3")} /></li>
        </ol>

        <p className="scoring"><Rich text={t("web.scoring")} /></p>
        <button onClick={onStart} className="btn">{t("web.openBrowser")} <Icon name="arrowRight" /></button>
      </div>
    </section>
  );
}
