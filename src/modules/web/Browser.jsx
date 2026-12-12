import Icon from "../../components/Icon.jsx";
import UrlBar from "./UrlBar.jsx";

// Simulovaný prohlížeč: záložka, adresní řádek se zámkem a obsah stránky
export default function Browser({ site, checking, onPickDomain, onLock, children }) {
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
            title="Informace o zabezpečení"
            onClick={onLock}
          >
            {https ? <Icon name="lock" /> : <><Icon name="alert" /> Nezabezpečeno</>}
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
