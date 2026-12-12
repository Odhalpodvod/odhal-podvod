import { useState } from "react";
import Icon from "../../components/Icon.jsx";
import { CHALLENGES, SAMPLES } from "../../data/hesla.js";
import { analyze, formatTime, strengthLevel } from "./passwordLogic.js";

// Laboratoř hesel + výzvy
export default function Lab({ done, onComplete, onNext }) {
  const [pw, setPw] = useState("");
  const [hidden, setHidden] = useState(false);
  const [justDone, setJustDone] = useState(null);

  const a = pw ? analyze(pw) : null;
  const level = a ? strengthLevel(a) : null;

  // Žák píše sám → kontrolujeme výzvy
  function handleInput(value) {
    setPw(value);
    if (!value) return;
    const analysis = analyze(value);
    CHALLENGES.forEach(c => {
      if (!done.includes(c.id) && c.check(analysis)) {
        onComplete(c.id);
        setJustDone(c.id);
      }
    });
  }

  // Ukázka – výzvy se nekontrolují
  function pickSample(sample) {
    setPw(sample);
  }

  const checklist = [
    [a && a.length >= 12, "Aspoň 12 znaků" + (a ? ` (${a.length})` : "")],
    [a && a.hasLower, "Malá písmena"],
    [a && a.hasUpper, "Velká písmena"],
    [a && a.hasDigit, "Číslice"],
    [a && a.hasSymbol, "Symboly nebo mezery"],
    [a && a.length > 0 && a.patterns.length === 0, "Žádná běžná slova ani vzory"]
  ];

  return (
    <div className="lab-grid">
      <div className="card">
        <h2 className="with-icon"><Icon name="key" /> Laboratoř hesel</h2>
        <p className="warn-note">
          Nepiš sem svoje skutečná hesla. Všechno se počítá jen v tvém prohlížeči a nikam se neodesílá,
          ale i tak zkoušej jen vymyšlená.
        </p>

        <div className="pw-input-row">
          <input
            id="pw-input"
            type={hidden ? "password" : "text"}
            value={pw}
            onChange={e => handleInput(e.target.value)}
            placeholder="Napiš heslo…"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            autoFocus
          />
          <button className="btn btn-secondary" onClick={() => setHidden(!hidden)}>
            {hidden ? <><Icon name="eye" /> Zobrazit</> : <><Icon name="eyeOff" /> Skrýt</>}
          </button>
        </div>

        <div className="samples">
          <span>Vyzkoušej:</span>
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
            {level ? level.label : "Začni psát…"}
          </span>
          <span className="crack"><Icon name="clock" /> Prolomení: <strong>{a ? formatTime(a.seconds) : "–"}</strong></span>
        </div>

        <ul className="checklist">
          {checklist.map(([ok, text]) => (
            <li key={text} className={ok ? "ok" : ""}><Icon name={ok ? "checkCircle" : "minus"} /> {text}</li>
          ))}
        </ul>

        {a && a.patterns.length > 0 && (
          <div className="patterns-box">
            <h4>Co útočník v hesle pozná:</h4>
            <ul>{a.patterns.map(p => <li key={p}>{p}</li>)}</ul>
          </div>
        )}
        {a && a.patterns.length === 0 && a.length >= 8 && (
          <div className="patterns-box clean">Útočník v hesle nenajde žádná běžná slova ani vzory.</div>
        )}

        <p className="assumption">
          Počítáme s útočníkem, který vyzkouší 10 miliard hesel za sekundu (výkonná grafická karta).
          Je to zjednodušený odhad – skutečné nástroje jsou ještě chytřejší.
        </p>
      </div>

      <div className="card">
        <h2 className="with-icon"><Icon name="target" /> Výzvy</h2>
        <p className="subtitle">Splň výzvy pomocí laboratoře. Splněné se samy odškrtnou.</p>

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
              <div className="challenge-points">+{c.points} b.</div>
            </div>
          );
        })}

        <p className="challenge-note">Výzvy se plní jen heslem, které napíšeš sám (ne ukázkou).</p>
        <button id="lab-next" className="btn" onClick={onNext}>Pokračovat <Icon name="arrowRight" /></button>
      </div>
    </div>
  );
}
