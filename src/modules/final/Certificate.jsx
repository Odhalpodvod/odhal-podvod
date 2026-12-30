import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useProgress } from "../../hooks/useProgress.js";
import { useLanguage } from "../../hooks/useLanguage.js";
import Icon from "../../components/Icon.jsx";
import { drawCertificate, downloadCanvas } from "./certificate.js";

export default function Certificate() {
  const { user } = useProgress();
  const { t, formatDate } = useLanguage();
  const canvasRef = useRef(null);
  const cert = user.certificate;

  useEffect(() => {
    if (canvasRef.current && cert) {
      drawCertificate(canvasRef.current, { ...cert, name: user.name, points: user.points }, t, formatDate);
    }
  }, [cert, user.name, user.points, t, formatDate]);

  if (!cert) return null;

  return (
    <section className="container">
      <div className="card cert-card">
        <h2 className="with-icon center"><Icon name="award" /> {t("final.certTitle")}</h2>
        <p className="subtitle">{t("final.certSubtitle")}</p>
        <canvas id="cert-canvas" ref={canvasRef} />
        <div className="results-actions">
          <button className="btn" onClick={() => downloadCanvas(canvasRef.current, t("final.certFile"))}>
            <Icon name="download" /> {t("final.certDownload")}
          </button>
          <Link to="/dashboard" className="btn btn-secondary">{t("common.backToDashboard")}</Link>
        </div>
      </div>
    </section>
  );
}
