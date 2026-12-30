import Icon from "../../components/Icon.jsx";
import { useT } from "../../hooks/useLanguage.js";

export default function MockWindow({ win, disabled, onButton }) {
  const t = useT();
  const buttons = (win.buttons || []).map(b => (
    <button key={b.label} className="mock-btn" disabled={disabled} onClick={() => onButton(b.choice)}>
      {b.label}
    </button>
  ));

  return (
    <div className={"os-window os-" + win.type}>
      <div className="os-titlebar">
        <span className="os-title">{win.title}</span>
        <span className="os-controls"><i></i><i></i><i></i></span>
      </div>

      <div className="os-body">
        {win.type === "popup" && (
          <div className="popup-alert">
            <div className="popup-icon"><Icon name="alert" /></div>
            <h2>{win.heading}</h2>
            <p>{win.text}</p>
            <div className="mock-actions">{buttons}</div>
          </div>
        )}

        {win.type === "explorer" && (
          <div className="explorer">
            <div className="explorer-path"><Icon name="folder" /> {t("soubory.thisPc")} › {win.title}</div>
            <div className="explorer-head">
              <span>{t("soubory.colName")}</span><span>{t("soubory.colType")}</span><span>{t("soubory.colSize")}</span>
            </div>
            {win.files.map(f => (
              <div key={f.name} className={"explorer-row" + (f.highlight ? " highlight" : "")}>
                <span className="ex-name"><Icon name={f.app ? "monitor" : "file"} /> {f.name}</span>
                <span>{f.type}</span>
                <span>{f.size}</span>
              </div>
            ))}
          </div>
        )}

        {win.type === "site" && (
          <div className="mock-site">
            <div className="mock-url"><Icon name="lock" /> {win.url}</div>
            <div className="mock-video">
              <Icon name="alert" />
              <h2>{win.heading}</h2>
              <p>{win.text}</p>
              <div className="mock-actions">{buttons}</div>
            </div>
          </div>
        )}

        {win.type === "settings" && (
          <div className="mock-settings">
            <div className="settings-side">
              <span>{t("soubory.settingsSystem")}</span><span>{t("soubory.settingsNetwork")}</span><span>{t("soubory.settingsPrivacy")}</span><span className="active">{t("soubory.settingsUpdate")}</span>
            </div>
            <div className="settings-main">
              <div className="settings-icon"><Icon name="refresh" /></div>
              <h2>{win.heading}</h2>
              <p>{win.text}</p>
              <div className="mock-actions">{buttons}</div>
            </div>
          </div>
        )}

        {win.type === "chat" && (
          <div className="mock-chat">
            <div className="chat-msg">
              <div className="chat-avatar"><Icon name="user" /></div>
              <div>
                <div className="chat-author">{win.author} <span>{t("common.todayAt", { time: "18:42" })}</span></div>
                <p>{win.text}</p>
                <div className="chat-file">
                  <Icon name="file" />
                  <div><strong>{win.file.name}</strong><span>{win.file.size}</span></div>
                  <div className="mock-actions">{buttons}</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
