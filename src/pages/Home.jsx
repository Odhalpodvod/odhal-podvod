import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useProgress } from "../hooks/useProgress.js";
import { useT } from "../hooks/useLanguage.js";
import { MODULES } from "../data/modules.js";
import Icon from "../components/Icon.jsx";
import LanguageSwitcher from "../components/LanguageSwitcher.jsx";

export default function Home() {
  const { user, createUser, resetProgress } = useProgress();
  const t = useT();
  const [name, setName] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    createUser(trimmed);
    navigate("/dashboard");
  }

  function handleNewUser() {
    if (confirm(t("home.confirmNewUser"))) {
      resetProgress();
      setName("");
    }
  }

  const practice = MODULES.filter(m => !m.final);
  const [welcomeBefore, welcomeAfter] = t("home.welcomeBack", { name: "\u0000" }).split("\u0000");

  return (
    <main className="hero">
      <div className="hero-box">
        <div className="hero-top">
          <div className="logo"><Icon name="shieldCheck" /> {t("common.appName")}</div>
          <LanguageSwitcher />
        </div>
        <h1>{t("home.title")}</h1>
        <p className="lead">{t("home.lead", { count: practice.length })}</p>

        <ul className="features">
          {practice.map(m => (
            <li key={m.id}><Icon name={m.icon} /> {t(`modules.${m.id}.title`)}</li>
          ))}
          <li><Icon name="award" /> {t("home.certificateFeature")}</li>
        </ul>

        {user ? (
          <div id="continue-box">
            <p>{welcomeBefore}<strong>{user.name}</strong>{welcomeAfter}</p>
            <Link to="/dashboard" className="btn">{t("home.continue")} <Icon name="arrowRight" /></Link>
            <button onClick={handleNewUser} className="btn btn-secondary">
              {t("home.newUser")}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <label htmlFor="name-input">{t("home.nameLabel")}</label>
            <div className="row">
              <input
                type="text"
                id="name-input"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder={t("home.namePlaceholder")}
                maxLength={30}
                required
                autoFocus
              />
              <button type="submit" className="btn">{t("home.startTraining")} <Icon name="arrowRight" /></button>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}
