import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useProgress } from "../../hooks/useProgress.js";
import Icon from "../../components/Icon.jsx";
import { drawCertificate, downloadCanvas } from "./certificate.js";

// Certifikát se jménem – nakreslený do canvasu, ke stažení jako PNG
export default function Certificate() {
  const { user } = useProgress();
  const canvasRef = useRef(null);
  const cert = user.certificate;

  useEffect(() => {
    if (canvasRef.current && cert) {
      drawCertificate(canvasRef.current, { ...cert, name: user.name, points: user.points });
    }
  }, [cert, user.name, user.points]);

  if (!cert) return null;

  return (
    <section className="container">
      <div className="card cert-card">
        <h2 className="with-icon center"><Icon name="award" /> Tvůj certifikát</h2>
        <p className="subtitle">Stáhni si ho jako obrázek.</p>
        <canvas id="cert-canvas" ref={canvasRef} />
        <div className="results-actions">
          <button className="btn" onClick={() => downloadCanvas(canvasRef.current, "certifikat-odhal-podvod.png")}>
            <Icon name="download" /> Stáhnout certifikát (PNG)
          </button>
          <Link to="/dashboard" className="btn btn-secondary">Zpět na přehled</Link>
        </div>
      </div>
    </section>
  );
}
