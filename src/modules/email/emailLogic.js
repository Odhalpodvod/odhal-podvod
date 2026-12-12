// Pomocné funkce modulu „Podvodné e-maily“

// Rozdělí e-mail na klikatelné části (odesílatel, předmět, odstavce, odkaz, příloha)
export function prepareEmail(e, userName) {
  const segments = [];

  function addSeg(kind, data) {
    const seg = {
      id: e.id + "-" + segments.length,
      kind,
      text: (data.text || "").replace(/\{jmeno\}/g, userName),
      url: data.url || null,
      clue: data.clue || null
    };
    segments.push(seg);
    return seg;
  }

  const fromSeg = addSeg("from", { text: e.from.address, clue: e.from.clue });
  const subjectSeg = addSeg("subject", e.subject);
  const bodySegs = e.body.map(b => addSeg(b.type === "link" ? "link" : "text", b));
  const attachmentSeg = e.attachment
    ? addSeg("attachment", { text: e.attachment.name, clue: e.attachment.clue })
    : null;

  return { ...e, segments, fromSeg, subjectSeg, bodySegs, attachmentSeg };
}

// Maximum bodů: 2 za rozhodnutí + 1 za každý varovný znak
export function maxPointsOf(emails) {
  return emails.reduce((sum, e) => sum + 2 + e.segments.filter(s => s.clue).length, 0);
}

// Vyhodnotí rozhodnutí u jednoho e-mailu
export function evaluate(email, flagged, saysPhishing) {
  const clueSegs = email.segments.filter(s => s.clue);
  const found = clueSegs.filter(s => flagged.includes(s.id)).length;
  const falseFlags = email.segments.filter(s => !s.clue && flagged.includes(s.id)).length;
  const correct = saysPhishing === email.phishing;
  const points = Math.max(0, (correct ? 2 : 0) + found - falseFlags);
  return { correct, found, totalClues: clueSegs.length, falseFlags, points };
}

// Popisek části e-mailu do vyhodnocení
export function segLabel(seg, shorten) {
  if (seg.kind === "from") return "Odesílatel";
  if (seg.kind === "subject") return "Předmět";
  if (seg.kind === "link") return "Odkaz";
  if (seg.kind === "attachment") return "Příloha";
  return "„" + shorten(seg.text, 45) + "“";
}
