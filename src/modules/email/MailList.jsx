import Icon from "../../components/Icon.jsx";
import { shorten } from "../../utils/results.js";
import { useT } from "../../hooks/useLanguage.js";

export default function MailList({ emails, results, currentId, onOpen }) {
  const t = useT();
  const left = emails.filter(e => !results[e.id]).length;

  return (
    <aside className="mail-list">
      <div className="mail-list-header">
        <Icon name="inbox" /> {t("email.inbox")} <span>{left > 0 ? t("email.left", { count: left }) : t("email.allDone")}</span>
      </div>
      <ul id="mail-items">
        {emails.map(e => {
          const res = results[e.id];
          const preview = e.bodySegs.filter(s => s.kind === "text").map(s => s.text).join(" ");
          const className = "mail-item" + (res ? "" : " unread") + (e.id === currentId ? " active" : "");

          return (
            <li key={e.id} className={className} onClick={() => onOpen(e.id)}>
              <div className="mi-top">
                <span className="mi-name">{e.from.name}</span>
                <span className="mi-time">{e.time}</span>
              </div>
              <div className="mi-subject">{e.subjectSeg.text}</div>
              <div className="mi-preview">{shorten(preview, 70)}</div>
              {res && (
                <div className={"mi-status " + (res.correct ? "ok" : "bad")}>
                  <Icon name={res.correct ? "check" : "x"} /> {res.correct ? t("email.statusCorrect") : t("email.statusWrong")} · +{t("common.pointsShort", { count: res.points })}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
