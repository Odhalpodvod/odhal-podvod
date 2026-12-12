// Analýza síly hesla – stejný výpočet jako ve staré verzi
import { COMMON_PASSWORDS, COMMON_WORDS, KEYBOARD_SEQUENCES } from "../../data/hesla.js";

const GUESSES_PER_SECOND = 1e10;               // 10 miliard pokusů za sekundu
const WORD_BITS = Math.log2(30000);            // slovo ze slovníku ≈ 1 z 30 000 možností
const SECONDS_PER_YEAR = 365.25 * 24 * 3600;
const WORDS_SORTED = [...COMMON_WORDS].sort((a, b) => b.length - a.length);
const LEET = { "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t", "@": "a", "$": "s", "!": "i" };

function plural(n, one, few, many) {
  if (n === 1) return one;
  if (n >= 2 && n <= 4) return few;
  return many;
}

// Převede sekundy na čitelný čas
export function formatTime(seconds) {
  if (seconds < 1) return "okamžitě";

  const units = [
    [60, "sekunda", "sekundy", "sekund"],
    [60, "minuta", "minuty", "minut"],
    [24, "hodina", "hodiny", "hodin"],
    [30.44, "den", "dny", "dní"],
    [12, "měsíc", "měsíce", "měsíců"]
  ];
  let value = seconds;
  for (const [size, one, few, many] of units) {
    if (value < size) {
      const n = Math.floor(value);
      return n + " " + plural(n, one, few, many);
    }
    value /= size;
  }

  const years = value;
  if (years < 1000) {
    const n = Math.floor(years);
    return n + " " + plural(n, "rok", "roky", "let");
  }
  if (years < 1e6) {
    const n = Math.floor(years / 1e3);
    return n + " " + plural(n, "tisíc", "tisíce", "tisíc") + " let";
  }
  if (years < 1e9) {
    const n = Math.floor(years / 1e6);
    return n + " " + plural(n, "milion", "miliony", "milionů") + " let";
  }
  if (years < 13.8e9) {
    const n = Math.floor(years / 1e9);
    return n + " " + plural(n, "miliarda", "miliardy", "miliard") + " let";
  }
  return "déle, než existuje vesmír";
}

function stripDiacritics(text) {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function fromLeet(text) {
  return text.split("").map(ch => LEET[ch] || ch).join("");
}

// Najde vzor (slovo, rok, řadu, opakování) začínající na pozici i
function findPattern(plain, norm, i, charBits) {
  // 1) Běžné slovo nebo jméno (i se záměnou písmen za čísla)
  for (const w of WORDS_SORTED) {
    if (norm.startsWith(w, i)) {
      const leetUsed = plain.substr(i, w.length) !== w;
      return {
        length: w.length,
        bits: WORD_BITS + (leetUsed ? 2 : 0),
        label: "Běžné slovo nebo jméno „" + w + "“" + (leetUsed ? " – záměna písmen za čísla útočníka nezmate" : "")
      };
    }
  }

  // 2) Letopočet
  const year = plain.slice(i).match(/^(19|20)\d\d/);
  if (year) {
    return { length: 4, bits: 7, label: "Letopočet „" + year[0] + "“ – roky narození se zkoušejí mezi prvními" };
  }

  // 3) Řada znaků (klávesnice, abeceda, čísla)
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
    return { length: best, bits: 6, label: "Řada znaků „" + plain.substr(i, best) + "“" };
  }

  // 4) Opakovaný znak
  let rep = 1;
  while (i + rep < plain.length && plain[i + rep] === plain[i]) rep++;
  if (rep >= 3) {
    return { length: rep, bits: charBits + 3, label: "Opakovaný znak „" + plain[i] + "“" };
  }

  return null;
}

export function analyze(pw) {
  const hasLower = /[a-záčďéěíňóřšťúůýž]/.test(pw);
  const hasUpper = /[A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ]/.test(pw);
  const hasDigit = /[0-9]/.test(pw);
  const hasSymbol = /[^a-zA-Z0-9áčďéěíňóřšťúůýžÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ]/.test(pw);
  const types = [hasLower, hasUpper, hasDigit, hasSymbol].filter(Boolean).length;

  // Velikost „abecedy“, ze které je heslo složené
  const pool = (hasLower ? 26 : 0) + (hasUpper ? 26 : 0) + (hasDigit ? 10 : 0) + (hasSymbol ? 33 : 0);
  const charBits = Math.log2(Math.max(pool, 10));

  const plain = stripDiacritics(pw.toLowerCase());
  const norm = fromLeet(plain);
  const patterns = [];
  let bits = 0;

  if (COMMON_PASSWORDS.includes(plain) || COMMON_PASSWORDS.includes(norm)) {
    bits = Math.log2(COMMON_PASSWORDS.length);
    patterns.push("Patří mezi nejpoužívanější hesla na světě – útočník ho zkusí úplně první");
  } else {
    let i = 0;
    while (i < plain.length) {
      const m = findPattern(plain, norm, i, charBits);
      if (m) {
        bits += m.bits;
        patterns.push(m.label);
        i += m.length;
      } else {
        bits += charBits;
        i++;
      }
    }
  }

  // V průměru útočník najde heslo v polovině všech pokusů
  const seconds = Math.pow(2, bits) / 2 / GUESSES_PER_SECOND;

  return {
    length: pw.length,
    hasLower, hasUpper, hasDigit, hasSymbol, types,
    bits,
    seconds,
    years: seconds / SECONDS_PER_YEAR,
    words: pw.split(/[\s\-._]+/).filter(w => w.length >= 2).length,
    patterns: [...new Set(patterns)]
  };
}

export function strengthLevel(a) {
  if (a.seconds < 3600) return { label: "Velmi slabé", color: "#ef4444" };
  if (a.years < 1) return { label: "Slabé", color: "#f97316" };
  if (a.years < 1000) return { label: "Střední", color: "#eab308" };
  if (a.years < 1e6) return { label: "Silné", color: "#84cc16" };
  return { label: "Velmi silné", color: "#22c55e" };
}
