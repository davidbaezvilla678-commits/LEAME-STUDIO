/** Minúsculas y sin acentos: "¿Cuánto CUESTA?" → "¿cuanto cuesta?" */
export function normalize(input: string) {
  return input.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

/** Coincidencia por inicio de palabra: "cotiz" encuentra "cotizacion". */
export function matchesKeyword(text: string, keyword: string) {
  const kw = normalize(keyword).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^a-z0-9ñ])${kw}`).test(text);
}

/** Palabras de un texto ya normalizado. */
export function words(text: string) {
  return text.split(/[^a-z0-9ñ]+/).filter(Boolean);
}

/** Distancia de edición, cortando en cuanto pasa de `max`. */
function distance(a: string, b: string, max: number) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      const v = Math.min(
        prev[j] + 1,
        cur[j - 1] + 1,
        prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
      cur.push(v);
      if (v < best) best = v;
    }
    if (best > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}

/**
 * Qué tan bien encaja una palabra clave en el texto (0 = nada).
 * · Coincidencia exacta por inicio de palabra: vale su largo
 *   (las frases de varias palabras pesan más que una suelta).
 * · Con un error de dedo ("cotisar", "branding" → "brandig"): vale menos.
 *   Solo para palabras clave de 5 letras o más, para no confundir cortas.
 */
export function keywordScore(text: string, tokens: string[], keyword: string) {
  const kw = normalize(keyword);
  if (matchesKeyword(text, kw)) return kw.length + (kw.includes(" ") ? 4 : 0);
  if (kw.includes(" ") || kw.length < 5) return 0;
  const tolerance = kw.length >= 8 ? 2 : 1;
  for (const t of tokens) {
    if (t.length < kw.length - 1) continue;
    // La palabra clave puede ser el inicio ("cotiz" en "cotizacion").
    const head = t.slice(0, kw.length);
    if (
      distance(head, kw, tolerance) <= tolerance ||
      distance(t, kw, tolerance) <= tolerance
    )
      return kw.length * 0.6;
  }
  return 0;
}
