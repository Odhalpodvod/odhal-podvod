import { useEffect } from "react";

// Vyskakovací okno – zavře se klikem mimo okno nebo klávesou Escape
export default function Modal({ onClose, children }) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="modal" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-box">{children}</div>
    </div>
  );
}
