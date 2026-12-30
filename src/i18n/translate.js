function lookup(dict, key) {
  return key.split(".").reduce((node, part) => (node == null ? undefined : node[part]), dict);
}

function interpolate(text, vars) {
  return text.replace(/\{(\w+)\}/g, (match, name) => (vars[name] !== undefined ? String(vars[name]) : match));
}

export function createTranslator(dict, fallback, locale) {
  const rules = new Intl.PluralRules(locale);

  return function t(key, vars = {}) {
    let value = lookup(dict, key);
    if (value === undefined) value = lookup(fallback, key);
    if (value === undefined) return key;

    if (typeof value === "object" && !Array.isArray(value)) {
      const count = Number(vars.count ?? 0);
      const form = rules.select(count);
      value = value[form] ?? value.other ?? value.many ?? Object.values(value)[0];
    }

    if (typeof value !== "string") return value;
    return interpolate(value, vars);
  };
}
