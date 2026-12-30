import Icon from "../../components/Icon.jsx";
import { canHover } from "../../utils/results.js";
import { useT } from "../../hooks/useLanguage.js";
import Segment from "./Segment.jsx";
import MailFeedback from "./MailFeedback.jsx";

export default function MailView({
  email, result, flagged, viewRef,
  onToggle, onOpenLink, onHover, onDecide, onBack, onNext, hasNext
}) {
  const t = useT();

  if (!email) {
    return (
      <article className="mail-view" ref={viewRef}>
        <div className="mail-empty"><Icon name="mail" size={40} /><span>{t("email.pickEmail")}</span></div>
      </article>
    );
  }

  const answered = Boolean(result);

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
      <button className="back-btn" onClick={onBack}><Icon name="chevronLeft" /> {t("email.backToList")}</button>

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
              {canHover ? t("email.hintHover") : t("email.hintTouch")}
            </span>
          </div>
          <div className="decision">
            <div className="flag-count">{t("email.flagged", { count: flagged.length })}</div>
            <button className="btn btn-safe" onClick={() => onDecide(false)}><Icon name="check" /> {t("email.safe")}</button>
            <button className="btn btn-danger" onClick={() => onDecide(true)}><Icon name="flag" /> {t("email.phishing")}</button>
          </div>
        </>
      ) : (
        <div className="next-row">
          <button className="btn" onClick={onNext}>
            {hasNext ? <>{t("email.next")} <Icon name="arrowRight" /></> : t("common.showResults")}
          </button>
        </div>
      )}
    </article>
  );
}
