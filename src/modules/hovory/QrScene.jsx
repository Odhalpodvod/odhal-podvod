import Icon from "../../components/Icon.jsx";
import QrCode from "./QrCode.jsx";
import { useT } from "../../hooks/useLanguage.js";

export default function QrScene({ scenario, scanned, outcome, onScan }) {
  const t = useT();
  let domain = scenario.url;
  try {
    domain = new URL(scenario.url).hostname.split(".").slice(-2).join(".");
  } catch {
    domain = scenario.url;
  }

  return (
    <div className="qr-scene">
      <div className="qr-place">
        <div className="qr-place-title"><Icon name={scenario.id === "parkovani" ? "parking" : "store"} /> {scenario.scene.place}</div>
        <div className={"qr-sticker" + (scenario.id === "parkovani" ? " tilted" : "")}>
          <QrCode seed={scenario.url} />
          <p>{scenario.scene.sticker}</p>
        </div>
        {!scanned && (
          <button className="btn" onClick={onScan}><Icon name="camera" /> {t("hovory.scan")}</button>
        )}
      </div>

      {scanned && (
        <div className="qr-result">
          <div className="qr-phone-label"><Icon name="camera" /> {t("hovory.cameraFound")}</div>
          <div className="qr-link">
            <Icon name="link" />
            <div>
              <span>{t("hovory.openLink")}</span>
              <strong>{scenario.url}</strong>
            </div>
          </div>
          <p className="qr-domain">{t("hovory.mainDomain")} <strong>{domain}</strong></p>
          <p className="qr-look"><Icon name="search" /> {scenario.scene.look}</p>
          {outcome && <div className={"bubble-outcome " + outcome.verdict}>{outcome.chatNote}</div>}
        </div>
      )}
    </div>
  );
}
