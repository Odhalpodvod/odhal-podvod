import { useContext } from "react";
import { LanguageContext } from "../i18n/languageContext.js";

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside <LanguageProvider>");
  }
  return context;
}

export function useT() {
  return useLanguage().t;
}

export function useContent() {
  return useLanguage().content;
}
