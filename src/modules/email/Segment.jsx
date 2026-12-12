import { canHover } from "../../utils/results.js";

// Jedna klikatelná část e-mailu (odesílatel, předmět, věta, odkaz, příloha)
export default function Segment({ seg, flagged, answered, onToggle, onOpenLink, onHover }) {
  const isLink = seg.kind === "link";

  let className = "seg" + (isLink ? " mail-link" : "");
  if (!answered) {
    if (flagged) className += " flagged";
  } else {
    if (!isLink) className += " readonly";
    if (seg.clue) className += flagged ? " clue-found" : " clue-missed";
    else if (flagged) className += " false-flag";
  }

  function activate(e) {
    e.preventDefault();
    if (isLink) onOpenLink(seg);
    else if (!answered) onToggle(seg.id);
  }

  const Tag = isLink ? "a" : "span";

  return (
    <Tag
      className={className}
      tabIndex={0}
      onClick={activate}
      onKeyDown={e => { if (e.key === "Enter" || e.key === " ") activate(e); }}
      onMouseEnter={isLink && canHover ? () => onHover(seg.url) : undefined}
      onMouseLeave={isLink && canHover ? () => onHover(null) : undefined}
    >
      {seg.text}
    </Tag>
  );
}
