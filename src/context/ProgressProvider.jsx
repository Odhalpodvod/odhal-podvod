import { useEffect, useState } from "react";
import { ProgressContext } from "./progressContext.js";

// Stejný klíč jako ve staré verzi → postup uložený v prohlížeči zůstane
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
  // Při startu načteme uživatele z prohlížeče
  const [user, setUser] = useState(loadUser);

  // Kdykoliv se uživatel změní, uložíme ho
  useEffect(() => {
    try {
      if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      else localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.warn("Nepodařilo se uložit postup:", e);
    }
  }, [user]);

  // Vytvoří nového uživatele
  function createUser(name) {
    setUser({ name, points: 0, modules: {} });
  }

  // Uloží výsledek modulu (počítá se nejlepší pokus)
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

  // Uloží certifikát (jen když je lepší než předchozí)
  function saveCertificate(cert) {
    setUser(prev => {
      if (!prev) return prev;
      const old = prev.certificate;
      const better = !old || cert.correct > old.correct ||
        (cert.correct === old.correct && cert.score > old.score);
      return better ? { ...prev, certificate: cert } : prev;
    });
  }

  // Smaže veškerý postup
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
