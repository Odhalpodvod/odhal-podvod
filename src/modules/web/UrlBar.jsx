// Adresní řádek – v 1. kroku jsou části klikatelné, potom se zvýrazní hlavní doména
export default function UrlBar({ parsed: p, checking, onPick }) {
  const parts = [<span key="proto" className="url-proto">{p.protocol}://</span>];

  p.labels.forEach((label, i) => {
    if (i > 0) {
      let dotClass = "url-dot";
      if (!checking) dotClass += i > p.domainIndex ? " url-main" : " url-dim";
      parts.push(<span key={"dot" + i} className={dotClass}>.</span>);
    }
    parts.push(
      <UrlPart key={"l" + i} text={label} index={i} isMain={i >= p.domainIndex} checking={checking} onPick={onPick} />
    );
  });

  if (p.path) {
    parts.push(
      <UrlPart key="path" text={p.path} index="path" isMain={false} checking={checking} onPick={onPick} />
    );
  }

  return <div className="url-bar">{parts}</div>;
}

function UrlPart({ text, index, isMain, checking, onPick }) {
  if (!checking) {
    return <span className={"url-part " + (isMain ? "url-main" : "url-dim")}>{text}</span>;
  }
  return (
    <span
      className="url-part clickable"
      tabIndex={0}
      onClick={() => onPick(index)}
      onKeyDown={e => { if (e.key === "Enter") onPick(index); }}
    >
      {text}
    </span>
  );
}
