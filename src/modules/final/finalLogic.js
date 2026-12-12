// Konstanty a pomocné funkce závěrečné výzvy
export const PASS_RATIO = 0.75;     // na certifikát je potřeba aspoň 75 % správně
export const DEFAULT_TIME = 20;     // sekund na úkol
export const DEFAULT_ANSWERS = ["Podvod", "V pořádku"];
export const TYPE_LABELS = {
  email: "E-mail",
  url: "Webová stránka",
  sms: "SMS",
  password: "Heslo",
  file: "Soubor",
  situation: "Situace"
};
export const TYPE_ICONS = {
  email: "mail",
  url: "globe",
  sms: "message",
  password: "key",
  file: "file",
  situation: "users"
};

export function passCount(items) {
  return Math.ceil(items.length * PASS_RATIO);
}

export function getAnswers(item) {
  return item.answers || DEFAULT_ANSWERS;
}

// Teoretické maximum: 100 + 100 za rychlost + bonus za sérii (max 100)
export function maxScore(items) {
  return items.reduce((sum, _, i) => sum + 200 + Math.min(i * 20, 100), 0);
}
