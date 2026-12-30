import { useEffect, useRef } from "react";
import Bubble from "./Bubble.jsx";
import Icon from "../../components/Icon.jsx";
import { nowTime } from "../../utils/results.js";
import { useT } from "../../hooks/useLanguage.js";

export default function Phone({ scenario, chat, typing, choices, onChoose, onLink }) {
  const t = useT();
  const chatRef = useRef(null);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [chat, typing, choices]);

  return (
    <div className="phone">
      <div className="phone-screen">
        <div className="phone-status"><span>{nowTime()}</span><span className="status-icons"><Icon name="signal" /><Icon name="battery" /></span></div>

        <div className="phone-header">
          <span className="ph-back"><Icon name="chevronLeft" /></span>
          <div className="ph-avatar"><Icon name={scenario.avatar} /></div>
          <div>
            <div className="ph-name">{scenario.contact}</div>
            <div className="ph-info">{scenario.contactInfo}</div>
          </div>
        </div>

        <div className="chat" ref={chatRef}>
          <div className="chat-date">{t("common.today")}</div>
          {chat.map(msg => <Bubble key={msg.id} msg={msg} onLink={onLink} />)}
          {typing && <div className="typing"><i></i><i></i><i></i></div>}
        </div>

        {choices && (
          <div className="choices">
            <div className="choices-label">{t("sms.howReact")}</div>
            {choices.map((choice, i) => (
              <button key={i} className="choice-btn" onClick={() => onChoose(i)}>
                {choice.text}
              </button>
            ))}
          </div>
        )}

        <div className="phone-input"><span>{t("sms.messagePlaceholder")}</span><Icon name="send" /></div>
      </div>
    </div>
  );
}

