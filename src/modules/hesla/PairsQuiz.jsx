import { useState } from "react";
import Icon from "../../components/Icon.jsx";
import { useLanguage } from "../../hooks/useLanguage.js";
import { analyze, formatTime } from "./passwordLogic.js";

export default function PairsQuiz({ onAnswer, onFinish }) {
  const { t, content } = useLanguage();
  const { PAIRS } = content;
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);

  const p = PAIRS[index];
  const answered = picked !== null;
  const correct = picked === p.stronger;
  const isLast = index === PAIRS.length - 1;

  function pick(key) {
    if (answered) return;
    setPicked(key);
    onAnswer(key === p.stronger);
  }

  function next() {
    if (isLast) onFinish();
    else {
      setIndex(index + 1);
      setPicked(null);
    }
  }

  return (
    <div className="card quiz-card">
      <div className="quiz-progress">{t("hesla.pairOf", { n: index + 1, total: PAIRS.length })}</div>
      <h2>{t("hesla.pairsTitle")}</h2>

      <div className="pair">
        {["a", "b"].map(key => {
          let className = "pair-option";
          if (answered) {
            className += key === p.stronger ? " stronger" : " weaker";
            if (key === picked) className += " picked";
          }
          return (
            <button key={key} className={className} disabled={answered} onClick={() => pick(key)}>
              <span className="pair-pw">{p[key]}</span>
              {answered && <span className="pair-time"><Icon name="clock" /> {t("hesla.crackTime")} {formatTime(analyze(p[key]).seconds, t)}</span>}
            </button>
          );
        })}
      </div>

      {answered && (
        <>
          <div className={"quiz-feedback " + (correct ? "ok" : "bad")}>
            <h3 className="with-icon"><Icon name={correct ? "checkCircle" : "xCircle"} /> {correct ? t("hesla.correctPoint") : t("hesla.notThisTime")}</h3>
            <p>{p.explanation}</p>
          </div>
          <button className="btn" onClick={next}>
            {isLast ? t("hesla.toMyths") : t("hesla.nextPair")} <Icon name="arrowRight" />
          </button>
        </>
      )}
    </div>
  );
}
