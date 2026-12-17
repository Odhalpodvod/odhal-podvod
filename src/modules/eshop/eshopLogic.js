export function evaluateShop(shop, bought, selected) {
  const decisionCorrect = bought !== shop.fake;
  const found = shop.flags.filter(f => selected.includes(f)).length;
  const wrong = selected.filter(s => !shop.flags.includes(s)).length;
  const signalPoints = shop.fake && !bought ? Math.max(0, found - wrong) : 0;
  return {
    bought,
    selected,
    decisionCorrect,
    found,
    wrong,
    points: (decisionCorrect ? 2 : 0) + signalPoints
  };
}

export function maxPointsOf(shops) {
  return shops.reduce((sum, s) => sum + 2 + s.flags.length, 0);
}

export function formatPrice(value) {
  return value.toLocaleString("cs-CZ") + " Kč";
}
