// Nakreslí certifikát do <canvas>
export function drawCertificate(canvas, cert) {
  const W = 1600;
  const H = 1130;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  const font = '"Segoe UI", system-ui, sans-serif';

  // Pozadí
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#0f172a");
  bg.addColorStop(1, "#1e3a5f");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Rámečky
  ctx.strokeStyle = "#f59e0b";
  ctx.lineWidth = 6;
  ctx.strokeRect(40, 40, W - 80, H - 80);
  ctx.strokeStyle = "rgba(245, 158, 11, .45)";
  ctx.lineWidth = 2;
  ctx.strokeRect(62, 62, W - 124, H - 124);

  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";

  // Logo – štít s fajfkou (stejný jako ikona v aplikaci)
  drawShield(ctx, W / 2, 150, 4);

  ctx.fillStyle = "#38bdf8";
  ctx.font = "600 34px " + font;
  ctx.fillText("ODHAL PODVOD", W / 2, 255);

  ctx.fillStyle = "#ffffff";
  ctx.font = "800 100px " + font;
  ctx.fillText("CERTIFIKÁT", W / 2, 375);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "32px " + font;
  ctx.fillText("Tímto potvrzujeme, že", W / 2, 455);

  // Jméno
  ctx.fillStyle = "#f59e0b";
  ctx.font = "700 84px " + font;
  ctx.fillText(cert.name, W / 2, 560, W - 260);

  ctx.strokeStyle = "rgba(245, 158, 11, .6)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 380, 590);
  ctx.lineTo(W / 2 + 380, 590);
  ctx.stroke();

  // Text
  ctx.fillStyle = "#e2e8f0";
  ctx.font = "34px " + font;
  ctx.fillText("úspěšně dokončil(a) interaktivní výcvik kybernetické bezpečnosti", W / 2, 665);
  ctx.fillText(`a v závěrečné výzvě zvládl(a) ${cert.correct} z ${cert.total} situací.`, W / 2, 715);

  // Titul
  const title = cert.correct === cert.total ? "Mistr kyberbezpečnosti" : "Lovec podvodů";
  ctx.fillStyle = "#22c55e";
  ctx.font = "700 48px " + font;
  ctx.fillText(title, W / 2, 815);

  // Statistiky
  ctx.fillStyle = "#94a3b8";
  ctx.font = "28px " + font;
  ctx.fillText(`Skóre závěrečné výzvy: ${cert.score}   •   Body z modulů: ${cert.points}`, W / 2, 880);

  // Datum a podpis
  const date = new Date(cert.date).toLocaleDateString("cs-CZ");
  ctx.strokeStyle = "rgba(148, 163, 184, .5)";
  ctx.beginPath();
  ctx.moveTo(140, 975); ctx.lineTo(560, 975);
  ctx.moveTo(W - 560, 975); ctx.lineTo(W - 140, 975);
  ctx.stroke();

  ctx.fillStyle = "#cbd5e1";
  ctx.font = "28px " + font;
  ctx.textAlign = "left";
  ctx.fillText("Datum: " + date, 140, 1020);
  ctx.textAlign = "right";
  ctx.fillText("Odhal podvod – školní projekt", W - 140, 1020);
}

// Nakreslí štít s fajfkou (cesta z ikony 24×24, zvětšená)
function drawShield(ctx, cx, cy, scale) {
  ctx.save();
  ctx.translate(cx - 12 * scale, cy - 12 * scale);
  ctx.scale(scale, scale);
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 1.6;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke(new Path2D("M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"));
  ctx.stroke(new Path2D("m9 12 2 2 4-4"));
  ctx.restore();
}

// Stáhne obsah canvasu jako PNG
export function downloadCanvas(canvas, filename) {
  canvas.toBlob(blob => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
}
