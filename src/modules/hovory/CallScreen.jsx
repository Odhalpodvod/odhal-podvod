import { useEffect, useRef } from "react";
import Icon from "../../components/Icon.jsx";
import Bubble from "../sms/Bubble.jsx";
import { useT } from "../../hooks/useLanguage.js";

function formatDuration(s) {
  return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
}

export default function CallScreen({ scenario, stage, chat, typing, seconds, ended, onAccept, onDecline }) {
  const t = useT();
  const chatRef = useRef(null);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [chat, typing]);

  return (
    <div className="phone">
      <div className="phone-screen call-screen">
        {stage === "incoming" ? (
          <div className="incoming">
            <p className="incoming-label">{t("hovory.incoming")}</p>
            <div className="call-avatar"><Icon name="user" /></div>
            <h2>{scenario.caller.name}</h2>
            <p className="call-number">{scenario.caller.number}</p>
            <div className="call-actions">
              <button className="call-btn decline" onClick={onDecline} aria-label={t("hovory.decline")}>
                <Icon name="phoneOff" />
              </button>
              <button className="call-btn accept" onClick={onAccept} aria-label={t("hovory.accept")}>
                <Icon name="phone" />
              </button>
            </div>
            <div className="call-labels"><span>{t("hovory.decline")}</span><span>{t("hovory.accept")}</span></div>
          </div>
        ) : (
          <>
            <div className="call-header">
              <div className="call-avatar small"><Icon name="user" /></div>
              <div>
                <div className="call-name">{scenario.caller.name}</div>
                <div className="call-time">{ended ? t("hovory.ended") : formatDuration(seconds)}</div>
              </div>
            </div>
            <div className="chat transcript" ref={chatRef}>
              {chat.map(msg => <Bubble key={msg.id} msg={msg} onLink={() => {}} />)}
              {typing && <div className="typing"><i></i><i></i><i></i></div>}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
