import Icon from "../../components/Icon.jsx";
import { canHover } from "../../utils/results.js";
import Segment from "./Segment.jsx";
import MailFeedback from "./MailFeedback.jsx";

// Otevřený e-mail vpravo
export default function MailView({
  email, result, flagged, viewRef,
  onToggle, onOpenLink, onHover, onDecide, onBack, onNext, hasNext
}) {
  if (!email) {
    return (
      <article className="mail-view" ref={viewRef}>
        <div className="mail-empty"><Icon name="mail" size={40} /><span>Vyber e-mail ze seznamu</span></div>
      </article>
    );
  }

  const answered = Boolean(result);

  // Pomocná funkce, ať nemusíme pořád opakovat stejné props
  const seg = s => (
    <Segment
      key={s.id}
      seg={s}
      flagged={flagged.includes(s.id)}
      answered={answered}
      onToggle={onToggle}
      onOpenLink={onOpenLink}
      onHover={onHover}
    />
  );

  return (
    <article className="mail-view" ref={viewRef}>
      <button className="back-btn" onClick={onBack}><Icon name="chevronLeft" /> Zpět na seznam</button>

      {answered && <MailFeedback email={email} result={result} flagged={flagged} />}

      <h2 className="mail-subject">{seg(email.subjectSeg)}</h2>

      <div className="mail-from">
        <div className="avatar">{email.from.name.charAt(0)}</div>
        <div className="from-info">
          <strong>{email.from.name}</strong>
          <div className="from-address">&lt;{seg(email.fromSeg)}&gt;</div>
        </div>
        <div className="mail-time">{email.time}</div>
      </div>

      <div className="mail-body">
        {email.bodySegs.map(s => <p key={s.id}>{seg(s)}</p>)}
      </div>

      {email.attachmentSeg && (
        <div className="attachment"><Icon name="paperclip" /> {seg(email.attachmentSeg)}</div>
      )}

      {!answered ? (
        <>
          <div className="mail-hint">
            <Icon name="lightbulb" />
            <span>
              {canHover
                ? "Klikni na všechno, co ti připadá podezřelé. Když najedeš myší na odkaz, dole uvidíš, kam vede. Pak se rozhodni."
                : "Klepni na všechno, co ti připadá podezřelé. Klepnutím na odkaz uvidíš, kam vede. Pak se rozhodni."}
            </span>
          </div>
          <div className="decision">
            <div className="flag-count">Označeno: {flagged.length}</div>
            <button className="btn btn-safe" onClick={() => onDecide(false)}><Icon name="check" /> Bezpečný e-mail</button>
            <button className="btn btn-danger" onClick={() => onDecide(true)}><Icon name="flag" /> Je to podvod</button>
          </div>
        </>
      ) : (
        <div className="next-row">
          <button className="btn" onClick={onNext}>
            {hasNext ? <>Další e-mail <Icon name="arrowRight" /></> : "Zobrazit výsledky"}
          </button>
        </div>
      )}
    </article>
  );
}
