import Icon from "../../components/Icon.jsx";
import { shorten } from "../../utils/results.js";

// Seznam e-mailů vlevo
export default function MailList({ emails, results, currentId, onOpen }) {
  const left = emails.filter(e => !results[e.id]).length;

  return (
    <aside className="mail-list">
      <div className="mail-list-header">
        <Icon name="inbox" /> Doručená pošta <span>{left > 0 ? `(zbývá ${left})` : "(hotovo)"}</span>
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
                  <Icon name={res.correct ? "check" : "x"} /> {res.correct ? "Správně" : "Chyba"} · +{res.points} b.
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
