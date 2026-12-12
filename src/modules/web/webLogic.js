// Pomocné funkce modulu „Falešné weby“

// Rozloží adresu na části
export function parseUrl(url) {
  const [protocol, rest] = url.split("://");
  const slash = rest.indexOf("/");
  const host = slash === -1 ? rest : rest.slice(0, slash);
  const path = slash === -1 ? "" : rest.slice(slash);
  const labels = host.split(".");
  return {
    protocol,
    host,
    path,
    labels,
    domainIndex: labels.length - 2,          // hlavní doména = předposlední část
    mainDomain: labels.slice(-2).join(".")   // např. "overeni-uctu.com"
  };
}

// Vyhodnotí, na kterou část adresy žák klikl
export function checkDomain(p, i) {
  if (i === p.domainIndex) {
    return { correct: true, msg: `Správně – stránka patří doméně ${p.mainDomain}.` };
  }
  if (i === "path") {
    return { correct: false, msg: `To je cesta – říká jen, jaká stránka webu je otevřená, ne komu web patří. Hlavní doména je ${p.mainDomain}.` };
  }
  if (i === p.labels.length - 1) {
    return { correct: false, msg: `„.${p.labels[i]}“ je jen koncovka. Hlavní doména je část těsně před ní: ${p.mainDomain}.` };
  }
  return { correct: false, msg: `„${p.labels[i]}“ je jen subdoména – tu si může pojmenovat, jak chce, kdokoliv, kdo vlastní doménu. Hlavní doména je ${p.mainDomain}.` };
}

// Body za jednu stránku: doména +1, rozhodnutí +2
export function evaluateSite(site, domainCorrect, loggedIn) {
  const decisionCorrect = loggedIn !== site.fake; // na pravé se přihlásit, z falešné odejít
  const points = (domainCorrect ? 1 : 0) + (decisionCorrect ? 2 : 0);
  return { domainCorrect, decisionCorrect, points, loggedIn };
}
