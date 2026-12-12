import { useEffect, useRef } from "react";
import Bubble from "./Bubble.jsx";
import Icon from "../../components/Icon.jsx";
import { nowTime } from "../../utils/results.js";

// Simulovaný telefon s chatem a volbami
export default function Phone({ scenario, chat, typing, choices, onChoose, onLink }) {
  const chatRef = useRef(null);

  // Po každé nové zprávě posuneme chat dolů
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
          <div className="chat-date">Dnes</div>
          {chat.map(msg => <Bubble key={msg.id} msg={msg} onLink={onLink} />)}
          {typing && <div className="typing"><i></i><i></i><i></i></div>}
        </div>

        {choices && (
          <div className="choices">
            <div className="choices-label">Jak zareaguješ?</div>
            {choices.map(choice => (
              <button key={choice.text} className="choice-btn" onClick={() => onChoose(choice)}>
                {choice.text}
              </button>
            ))}
          </div>
        )}

        <div className="phone-input"><span>Zpráva…</span><Icon name="send" /></div>
      </div>
    </div>
  );
}

