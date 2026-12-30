import { useEffect, useMemo, useState } from "react";
import { LanguageContext } from "./languageContext.js";
import { LANGUAGE_CODES, detectLanguage, languageInfo } from "./languages.js";
import { createTranslator } from "./translate.js";
import { UI } from "./ui/index.js";
import { CONTENT } from "../data/index.js";

const STORAGE_KEY = "odhalPodvodLang";

function loadLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return LANGUAGE_CODES.includes(saved) ? saved : detectLanguage();
  } catch {
    return detectLanguage();
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(loadLanguage);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      console.warn("Language could not be saved:", e);
    }
    document.documentElement.lang = lang;
    document.title = UI[lang].meta.title;
  }, [lang]);

  const value = useMemo(() => {
    const info = languageInfo(lang);
    const t = createTranslator(UI[lang], UI.cs, info.locale);
    const formatPrice = amount =>
      new Intl.NumberFormat(info.locale, {
        style: "currency",
        currency: info.currency,
        maximumFractionDigits: Number.isInteger(amount) ? 0 : 2,
        minimumFractionDigits: Number.isInteger(amount) ? 0 : 2
      }).format(amount);
    const formatDate = date => new Date(date).toLocaleDateString(info.locale);

    return { lang, setLang, locale: info.locale, t, content: CONTENT[lang], formatPrice, formatDate };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
