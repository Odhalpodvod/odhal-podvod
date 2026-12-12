// Jedna bublina v chatu
export default function Bubble({ msg, onLink }) {
  if (msg.from === "notification") return <div className="bubble-notification">{msg.text}</div>;
  if (msg.from === "action") return <div className="bubble-action">{msg.text}</div>;
  if (msg.from === "outcome") return <div className={"bubble-outcome " + msg.verdict}>{msg.text}</div>;

  return (
    <div className={"bubble " + (msg.from === "me" ? "bubble-me" : "bubble-them")}>
      <span>{msg.text}</span>
      {msg.link && (
        <>
          <br />
          <a
            href="#"
            className="sms-link"
            onClick={e => { e.preventDefault(); onLink(msg.link); }}
          >
            {msg.link}
          </a>
        </>
      )}
      <span className="bubble-time">{msg.time}</span>
    </div>
  );
}
