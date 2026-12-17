import { useEffect, useState } from "react";
import { ProgressContext } from "./progressContext.js";

const STORAGE_KEY = "odhalPodvod";

function loadUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function ProgressProvider({ children }) {
  const [user, setUser] = useState(loadUser);

  useEffect(() => {
    try {
      if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      else localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.warn("Nepodařilo se uložit postup:", e);
    }
  }, [user]);

  function createUser(name) {
    setUser({ name, points: 0, modules: {} });
  }

  function saveModuleResult(moduleId, score, max) {
    setUser(prev => {
      if (!prev) return prev;
      const previous = prev.modules[moduleId];
      if (previous && score <= previous.score) return prev;

      const oldScore = previous ? previous.score : 0;
      return {
        ...prev,
        points: prev.points + score - oldScore,
        modules: { ...prev.modules, [moduleId]: { score, max } }
      };
    });
  }

  function saveCertificate(cert) {
    setUser(prev => {
      if (!prev) return prev;
      const old = prev.certificate;
      const better = !old || cert.correct > old.correct ||
        (cert.correct === old.correct && cert.score > old.score);
      return better ? { ...prev, certificate: cert } : prev;
    });
  }

  function resetProgress() {
    setUser(null);
  }

  const value = { user, createUser, saveModuleResult, saveCertificate, resetProgress };

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}
