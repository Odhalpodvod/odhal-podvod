export function resultTier(pct, titles) {
  if (pct >= 80) return { icon: "trophy", title: titles.great };
  if (pct >= 50) return { icon: "checkCircle", title: "Dobrá práce" };
  return { icon: "target", title: "Ještě to chce trénink" };
}

export function shorten(text, max) {
  const t = text.replace(/\n/g, " ");
  return t.length > max ? t.slice(0, max - 1) + "…" : t;
}

export function hostOf(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

export const canHover = typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches;

export function nowTime() {
  const d = new Date();
  return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
}
