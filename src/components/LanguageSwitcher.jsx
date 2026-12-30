import { useLanguage } from "../hooks/useLanguage.js";
import { LANGUAGES } from "../i18n/languages.js";

export default function LanguageSwitcher({ className = "" }) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div className={"lang-switch " + className} role="group" aria-label={t("common.language")}>
      {LANGUAGES.map(l => (
        <button
          key={l.code}
          type="button"
          className={"lang-btn" + (l.code === lang ? " active" : "")}
          aria-pressed={l.code === lang}
          title={l.label}
          lang={l.code}
          onClick={() => setLang(l.code)}
        >
          {l.short}
        </button>
      ))}
    </div>
  );
}
