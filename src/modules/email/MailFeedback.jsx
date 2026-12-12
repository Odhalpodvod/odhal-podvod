import Icon from "../../components/Icon.jsx";
import { shorten } from "../../utils/results.js";
import { segLabel } from "./emailLogic.js";

// Vyhodnocení po rozhodnutí
export default function MailFeedback({ email, result, flagged }) {
  let title;
  if (result.correct) title = email.phishing ? "Správně, byl to podvod." : "Správně, tento e-mail je v pořádku.";
  else title = email.phishing ? "Pozor – tohle byl podvod." : "Tento e-mail byl ve skutečnosti v pořádku.";

  let pts = `Získáno: +${result.points} b.`;
  if (result.totalClues > 0) pts += ` · Varovné znaky: ${result.found} z ${result.totalClues}`;
  if (result.falseFlags > 0) pts += ` · Zbytečně označeno: ${result.falseFlags}× (−${result.falseFlags})`;

  const clues = email.segments.filter(s => s.clue);

  return (
    <div className={"feedback " + (result.correct ? "ok" : "bad")}>
      <h3 className="with-icon"><Icon name={result.correct ? "checkCircle" : "xCircle"} /> {title}</h3>
      <p className="fb-points">{pts}</p>
      <p className="fb-summary">{email.summary}</p>

      {clues.length > 0 && (
        <>
          <ul className="clue-list">
            {clues.map(s => {
              const found = flagged.includes(s.id);
              return (
                <li key={s.id} className={found ? "found" : "missed"}>
                  <strong>{found ? "Našel jsi" : "Přehlédl jsi"} – {segLabel(s, shorten)}: </strong>
                  {s.clue}
                </li>
              );
            })}
          </ul>
          <p className="fb-legend">
            V e-mailu níže: zeleně = našel jsi · oranžově = přehlédl jsi · šedě = označil jsi zbytečně
          </p>
        </>
      )}
    </div>
  );
}
