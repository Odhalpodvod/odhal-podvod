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
    domainIndex: labels.length - 2,
    mainDomain: labels.slice(-2).join(".")
  };
}

export function checkDomain(p, i) {
  const main = p.mainDomain;
  if (i === p.domainIndex) return { correct: true, kind: "correct", main };
  if (i === "path") return { correct: false, kind: "path", main };
  if (i === p.labels.length - 1) return { correct: false, kind: "tld", label: p.labels[i], main };
  return { correct: false, kind: "sub", label: p.labels[i], main };
}

export function domainMessage(answer, t) {
  const vars = { main: answer.main, label: answer.label };
  if (answer.kind === "correct") return t("web.domainCorrect", vars);
  if (answer.kind === "path") return t("web.domainPath", vars);
  if (answer.kind === "tld") return t("web.domainTld", vars);
  return t("web.domainSub", vars);
}

export function evaluateSite(site, domainCorrect, loggedIn) {
  const decisionCorrect = loggedIn !== site.fake;
  const points = (domainCorrect ? 1 : 0) + (decisionCorrect ? 2 : 0);
  return { domainCorrect, decisionCorrect, points, loggedIn };
}
