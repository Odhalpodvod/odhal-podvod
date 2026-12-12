import Icon from "../../components/Icon.jsx";

// Obsah úkolu podle typu (e-mail, web, SMS, hesla, soubor, situace)
export default function ItemContent({ item }) {
  const c = item.content;

  if (item.type === "email") {
    return (
      <div className="mini-email">
        <div className="me-head">
          <div className="me-avatar">{c.fromName.charAt(0)}</div>
          <div>
            <strong>{c.fromName}</strong>
            <div className="me-addr">&lt;{c.fromAddress}&gt;</div>
          </div>
        </div>
        <div className="me-subject">{c.subject}</div>
        <div className="me-preview">{c.preview}</div>
        {c.attachment && <div className="me-attach"><Icon name="paperclip" /> {c.attachment}</div>}
      </div>
    );
  }

  if (item.type === "url") {
    return (
      <div className="mini-browser">
        <div className="mb-bar">
          <span className="mb-lock"><Icon name={c.url.startsWith("https") ? "lock" : "alert"} /></span>
          <span className="mb-url">{c.url}</span>
        </div>
      </div>
    );
  }

  if (item.type === "sms") {
    return (
      <div className="mini-sms">
        <div className="ms-sender"><Icon name="message" /> {c.sender}</div>
        <div className="ms-bubble">{c.text}</div>
      </div>
    );
  }

  if (item.type === "password") {
    return (
      <div className="mini-pw">
        {["a", "b"].map(k => (
          <div key={k} className="pw-row">
            <span className="pw-key">{k.toUpperCase()}</span>
            <span className="pw-text">{c[k]}</span>
          </div>
        ))}
      </div>
    );
  }

  if (item.type === "file") {
    return (
      <div className="mini-file">
        <div className="mf-icon"><Icon name="file" /></div>
        <div>
          <div className="mf-name">{c.name}</div>
          <div className="mf-meta">{c.meta}</div>
        </div>
      </div>
    );
  }

  // situation
  return (
    <div className="mini-situation">
      <div className="sit-icon"><Icon name={c.icon || "users"} /></div>
      <p>{c.text}</p>
    </div>
  );
}
