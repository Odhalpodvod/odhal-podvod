// Jednoduchý „QR kód“ – jen obrázek (vzor se vygeneruje z textu, nedá se opravdu naskenovat)
const SIZE = 21;

function isFinder(x, y) {
  const inBox = (bx, by) => x >= bx && x < bx + 7 && y >= by && y < by + 7;
  return inBox(0, 0) || inBox(SIZE - 7, 0) || inBox(0, SIZE - 7);
}

function finderCell(x, y) {
  const bx = x >= SIZE - 7 ? SIZE - 7 : 0;
  const by = y >= SIZE - 7 ? SIZE - 7 : 0;
  const dx = x - bx, dy = y - by;
  const ring = Math.max(Math.abs(dx - 3), Math.abs(dy - 3));
  return ring === 3 || ring <= 1;
}

export default function QrCode({ seed, size = 140 }) {
  let hash = 0;
  for (const ch of seed) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;

  const cells = [];
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      let on;
      if (isFinder(x, y)) on = finderCell(x, y);
      else {
        hash = (hash * 1103515245 + 12345) >>> 0;
        on = (hash >>> 16) % 2 === 0;
      }
      if (on) cells.push(<rect key={x + "-" + y} x={x} y={y} width="1" height="1" />);
    }
  }

  return (
    <svg className="qr-code" width={size} height={size} viewBox={`-1 -1 ${SIZE + 2} ${SIZE + 2}`} shapeRendering="crispEdges">
      <rect x="-1" y="-1" width={SIZE + 2} height={SIZE + 2} fill="#fff" />
      <g fill="#0f172a">{cells}</g>
    </svg>
  );
}
