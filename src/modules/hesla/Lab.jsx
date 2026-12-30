import { useState } from "react";
import Icon from "../../components/Icon.jsx";
import { useLanguage } from "../../hooks/useLanguage.js";
import { analyze, formatTime, strengthLevel, patternLabel, CHALLENGE_CHECKS } from "./passwordLogic.js";

export default function Lab({ done, onComplete, onNext }) {
  const { t, content } = useLanguage();
  const { CHALLENGES, SAMPLES } = content;
  const [pw, setPw] = useState("");
  const [hidden, setHidden] = useState(false);
  const [justDone, setJustDone] = useState(null);

  const a = pw ? analyze(pw) : null;
  const level = a ? strengthLevel(a) : null;

  function handleInput(value) {
    setPw(value);
    if (!value) return;
    const analysis = analyze(value);
    CHALLENGES.forEach(c => {
      if (!done.includes(c.id) && CHALLENGE_CHECKS[c.id](analysis)) {
        onComplete(c.id);
        setJustDone(c.id);
      }
    });
  }

  function pickSample(sample) {
    setPw(sample);
  }

  const checklist = [
    [a && a.length >= 12, t("hesla.checkLength") + (a ? ` (${a.length})` : "")],
    [a && a.hasLower, t("hesla.checkLower")],
    [a && a.hasUpper, t("hesla.checkUpper")],
    [a && a.hasDigit, t("hesla.checkDigit")],
    [a && a.hasSymbol, t("hesla.checkSymbol")],
    [a && a.length > 0 && a.patterns.length === 0, t("hesla.checkPatterns")]
  ];

  return (
    <div className="lab-grid">
      <div className="card">
        <h2 className="with-icon"><Icon name="key" /> {t("hesla.labTitle")}</h2>
        <p className="warn-note">{t("hesla.labWarning")}</p>

        <div className="pw-input-row">
          <input
            id="pw-input"
            type={hidden ? "password" : "text"}
            value={pw}
            onChange={e => handleInput(e.target.value)}
            placeholder={t("hesla.placeholder")}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            autoFocus
          />
          <button className="btn btn-secondary" onClick={() => setHidden(!hidden)}>
            {hidden ? <><Icon name="eye" /> {t("hesla.show")}</> : <><Icon name="eyeOff" /> {t("hesla.hide")}</>}
          </button>
        </div>

        <div className="samples">
          <span>{t("hesla.tryThese")}</span>
          {SAMPLES.map(s => (
            <button key={s} className="sample-btn" onClick={() => pickSample(s)}>{s}</button>
          ))}
        </div>

        <div className="meter">
          <div
            className="meter-bar"
            style={{
              width: a ? Math.max(4, Math.min(100, (a.bits / 90) * 100)) + "%" : 0,
              background: level?.color
            }}
          />
        </div>
        <div className="strength-row">
          <span className="strength-label" style={{ color: level?.color }}>
            {level ? t("hesla.levels." + level.key) : t("hesla.startTyping")}
          </span>
          <span className="crack"><Icon name="clock" /> {t("hesla.crackTime")} <strong>{a ? formatTime(a.seconds, t) : "–"}</strong></span>
        </div>

        <ul className="checklist">
          {checklist.map(([ok, text], i) => (
            <li key={i} className={ok ? "ok" : ""}><Icon name={ok ? "checkCircle" : "minus"} /> {text}</li>
          ))}
        </ul>

        {a && a.patterns.length > 0 && (
          <div className="patterns-box">
            <h4>{t("hesla.patternsTitle")}</h4>
            <ul>{a.patterns.map(p => <li key={p.type + p.value}>{patternLabel(p, t)}</li>)}</ul>
          </div>
        )}
        {a && a.patterns.length === 0 && a.length >= 8 && (
          <div className="patterns-box clean">{t("hesla.patternsClean")}</div>
        )}

        <p className="assumption">{t("hesla.assumption")}</p>
      </div>

      <div className="card">
        <h2 className="with-icon"><Icon name="target" /> {t("hesla.challengesTitle")}</h2>
        <p className="subtitle">{t("hesla.challengesText")}</p>

        {CHALLENGES.map(c => {
          const isDone = done.includes(c.id);
          return (
            <div
              key={c.id}
              className={"challenge" + (isDone ? " done" : "") + (c.id === justDone ? " just-done" : "")}
            >
              <div className="challenge-icon">{isDone ? <Icon name="check" /> : c.level}</div>
              <div>
                <h4>{c.title}</h4>
                <p>{c.text}</p>
              </div>
              <div className="challenge-points">+{t("common.pointsShort", { count: c.points })}</div>
            </div>
          );
        })}

        <p className="challenge-note">{t("hesla.challengeNote")}</p>
        <button id="lab-next" className="btn" onClick={onNext}>{t("common.continue")} <Icon name="arrowRight" /></button>
      </div>
    </div>
  );
}
