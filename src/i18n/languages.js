export const LANGUAGES = [
  { code: "cs", label: "Čeština", short: "CZ", locale: "cs-CZ", currency: "CZK" },
  { code: "en", label: "English", short: "EN", locale: "en-IE", currency: "EUR" },
  { code: "pl", label: "Polski", short: "PL", locale: "pl-PL", currency: "PLN" }
];

export const LANGUAGE_CODES = LANGUAGES.map(l => l.code);

const BROWSER_MAP = { cs: "cs", sk: "cs", pl: "pl", en: "en" };

export function detectLanguage() {
  const wanted = typeof navigator !== "undefined" ? navigator.languages || [navigator.language] : [];
  for (const tag of wanted) {
    const code = BROWSER_MAP[String(tag).toLowerCase().split("-")[0]];
    if (code) return code;
  }
  return "en";
}

export function languageInfo(code) {
  return LANGUAGES.find(l => l.code === code) || LANGUAGES[0];
}
