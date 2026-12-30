import { COMMON_PASSWORDS, COMMON_WORDS, KEYBOARD_SEQUENCES } from "../../data/passwordLists.js";

const GUESSES_PER_SECOND = 1e10;
const WORD_BITS = Math.log2(30000);
const SECONDS_PER_YEAR = 365.25 * 24 * 3600;
const WORDS_SORTED = [...COMMON_WORDS].sort((a, b) => b.length - a.length);
const LEET = { "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t", "@": "a", "$": "s", "!": "i" };

export const CHALLENGE_CHECKS = {
  rok: a => a.years >= 1,
  pevnost: a => a.years >= 1000 && a.types >= 3,
  fraze: a => a.words >= 4 && a.length >= 20 && a.years >= 1e6
};

export function formatTime(seconds, t) {
  if (seconds < 1) return t("hesla.time.instant");

  const units = [
    [60, "second"],
    [60, "minute"],
    [24, "hour"],
    [30.44, "day"],
    [12, "month"]
  ];
  let value = seconds;
  for (const [size, key] of units) {
    if (value < size) return t("hesla.time." + key, { count: Math.floor(value) });
    value /= size;
  }

  const years = value;
  if (years < 1000) return t("hesla.time.year", { count: Math.floor(years) });
  if (years < 1e6) return t("hesla.time.thousandYears", { count: Math.floor(years / 1e3) });
  if (years < 1e9) return t("hesla.time.millionYears", { count: Math.floor(years / 1e6) });
  if (years < 13.8e9) return t("hesla.time.billionYears", { count: Math.floor(years / 1e9) });
  return t("hesla.time.universe");
}

function stripDiacritics(text) {
  return text.replace(/ł/g, "l").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function fromLeet(text) {
  return text.split("").map(ch => LEET[ch] || ch).join("");
}

function findPattern(plain, norm, i, charBits) {
  for (const w of WORDS_SORTED) {
    if (norm.startsWith(w, i)) {
      const leetUsed = plain.substr(i, w.length) !== w;
      return {
        length: w.length,
        bits: WORD_BITS + (leetUsed ? 2 : 0),
        pattern: { type: leetUsed ? "wordLeet" : "word", value: w }
      };
    }
  }

  const year = plain.slice(i).match(/^(19|20)\d\d/);
  if (year) {
    return { length: 4, bits: 7, pattern: { type: "year", value: year[0] } };
  }

  let best = 0;
  for (const seq of KEYBOARD_SEQUENCES) {
    for (let len = Math.min(seq.length, plain.length - i); len >= 3 && len > best; len--) {
      if (seq.includes(plain.substr(i, len))) {
        best = len;
        break;
      }
    }
  }
  if (best >= 3) {
    return { length: best, bits: 6, pattern: { type: "sequence", value: plain.substr(i, best) } };
  }

  let rep = 1;
  while (i + rep < plain.length && plain[i + rep] === plain[i]) rep++;
  if (rep >= 3) {
    return { length: rep, bits: charBits + 3, pattern: { type: "repeat", value: plain[i] } };
  }

  return null;
}

export function analyze(pw) {
  const hasLower = /\p{Ll}/u.test(pw);
  const hasUpper = /\p{Lu}/u.test(pw);
  const hasDigit = /[0-9]/.test(pw);
  const hasSymbol = /[^\p{L}\p{N}]/u.test(pw);
  const types = [hasLower, hasUpper, hasDigit, hasSymbol].filter(Boolean).length;

  const pool = (hasLower ? 26 : 0) + (hasUpper ? 26 : 0) + (hasDigit ? 10 : 0) + (hasSymbol ? 33 : 0);
  const charBits = Math.log2(Math.max(pool, 10));

  const plain = stripDiacritics(pw.toLowerCase());
  const norm = fromLeet(plain);
  const patterns = [];
  let bits = 0;

  if (COMMON_PASSWORDS.includes(plain) || COMMON_PASSWORDS.includes(norm)) {
    bits = Math.log2(COMMON_PASSWORDS.length);
    patterns.push({ type: "common", value: "" });
  } else {
    let i = 0;
    while (i < plain.length) {
      const m = findPattern(plain, norm, i, charBits);
      if (m) {
        bits += m.bits;
        patterns.push(m.pattern);
        i += m.length;
      } else {
        bits += charBits;
        i++;
      }
    }
  }

  const seconds = Math.pow(2, bits) / 2 / GUESSES_PER_SECOND;
  const unique = patterns.filter((p, idx) => patterns.findIndex(q => q.type === p.type && q.value === p.value) === idx);

  return {
    length: pw.length,
    hasLower, hasUpper, hasDigit, hasSymbol, types,
    bits,
    seconds,
    years: seconds / SECONDS_PER_YEAR,
    words: pw.split(/[\s\-._]+/).filter(w => w.length >= 2).length,
    patterns: unique
  };
}

export function patternLabel(pattern, t) {
  return t("hesla.patterns." + pattern.type, { value: pattern.value });
}

export function strengthLevel(a) {
  if (a.seconds < 3600) return { key: "veryWeak", color: "#ef4444" };
  if (a.years < 1) return { key: "weak", color: "#f97316" };
  if (a.years < 1000) return { key: "medium", color: "#eab308" };
  if (a.years < 1e6) return { key: "strong", color: "#84cc16" };
  return { key: "veryStrong", color: "#22c55e" };
}
