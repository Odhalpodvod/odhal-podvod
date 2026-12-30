import Icon from "../../components/Icon.jsx";
import UrlBar from "./UrlBar.jsx";
import { useT } from "../../hooks/useLanguage.js";

export default function Browser({ site, checking, onPickDomain, onLock, children }) {
  const t = useT();
  const https = site.parsed.protocol === "https";

  return (
    <div className="browser">
      <div className="browser-tabs">
        <span className="win-dots"><i></i><i></i><i></i></span>
        <div className="browser-tab"><Icon name={site.page.logo} /> {site.tabTitle}</div>
      </div>

      <div className="browser-nav">
        <span className="nav-btns">
          <Icon name="arrowLeft" /><Icon name="arrowRight" /><Icon name="rotate" />
        </span>
        <div className={"address-bar" + (checking ? " checking" : "")}>
          <button
            className={"lock-btn" + (https ? "" : " insecure")}
            title={t("web.securityInfo")}
            onClick={onLock}
          >
            {https ? <Icon name="lock" /> : <><Icon name="alert" /> {t("web.notSecure")}</>}
          </button>
          <UrlBar parsed={site.parsed} checking={checking} onPick={onPickDomain} />
        </div>
      </div>

      <div className="browser-page" style={{ "--brand": site.page.color }}>
        {children}
      </div>
    </div>
  );
}
