/** Minúsculas y sin acentos: "¿Cuánto CUESTA?" → "¿cuanto cuesta?" */
export function normalize(input: string) {
  return input
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}

/** Coincidencia por inicio de palabra: "cotiz" encuentra "cotizacion". */
export function matchesKeyword(text: string, keyword: string) {
  const kw = normalize(keyword).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^a-z0-9ñ])${kw}`).test(text);
}
