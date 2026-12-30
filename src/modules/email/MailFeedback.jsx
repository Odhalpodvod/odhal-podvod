import Icon from "../../components/Icon.jsx";
import { shorten } from "../../utils/results.js";
import { useT } from "../../hooks/useLanguage.js";
import { segLabel } from "./emailLogic.js";

export default function MailFeedback({ email, result, flagged }) {
  const t = useT();

  let title;
  if (result.correct) title = email.phishing ? t("email.fbCorrectPhish") : t("email.fbCorrectSafe");
  else title = email.phishing ? t("email.fbWrongPhish") : t("email.fbWrongSafe");

  let pts = t("common.gained", { count: result.points });
  if (result.totalClues > 0) pts += t("email.fbClues", { found: result.found, total: result.totalClues });
  if (result.falseFlags > 0) pts += t("email.fbFalse", { count: result.falseFlags });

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
                  <strong>{found ? t("email.found") : t("email.missed")} – {segLabel(s, shorten, t)}: </strong>
                  {s.clue}
                </li>
              );
            })}
          </ul>
          <p className="fb-legend">{t("email.legend")}</p>
        </>
      )}
    </div>
  );
}
