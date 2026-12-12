import { useState } from "react";
import Icon from "../../components/Icon.jsx";
import { MYTHS } from "../../data/hesla.js";

// Pravda, nebo mýtus?
export default function MythsQuiz({ onAnswer, onFinish }) {
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState(null);

  const m = MYTHS[index];
  const answered = answer !== null;
  const correct = answer === m.truth;
  const isLast = index === MYTHS.length - 1;

  function pick(value) {
    if (answered) return;
    setAnswer(value);
    onAnswer(value === m.truth);
  }

  function next() {
    if (isLast) onFinish();
    else {
      setIndex(index + 1);
      setAnswer(null);
    }
  }

  return (
    <div className="card quiz-card">
      <div className="quiz-progress">Tvrzení {index + 1} z {MYTHS.length}</div>
      <h2>Pravda, nebo mýtus?</h2>
      <p className="myth-statement">{m.statement}</p>

      <div className="myth-buttons">
        <button className="btn btn-safe" disabled={answered} onClick={() => pick(true)}><Icon name="check" /> Pravda</button>
        <button className="btn btn-danger" disabled={answered} onClick={() => pick(false)}><Icon name="x" /> Mýtus</button>
      </div>

      {answered && (
        <>
          <div className={"quiz-feedback " + (correct ? "ok" : "bad")}>
            <h3 className="with-icon"><Icon name={correct ? "checkCircle" : "xCircle"} /> {correct ? "Správně, +1 b." : "Tentokrát ne."}</h3>
            <p>{m.explanation}</p>
          </div>
          <button className="btn" onClick={next}>
            {isLast ? "Zobrazit výsledky" : <>Další tvrzení <Icon name="arrowRight" /></>}
          </button>
        </>
      )}
    </div>
  );
}
