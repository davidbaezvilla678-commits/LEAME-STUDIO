/**
 * Ejecuta `cb` cuando el navegador esté libre (o tras `timeout` ms).
 * Así preparar animaciones de secciones lejanas no bloquea la carga.
 * Devuelve una función para cancelar.
 */
export function whenIdle(cb: () => void, timeout = 1200) {
  if (typeof window === "undefined") return () => {};
  const w = window as Window & {
    requestIdleCallback?: (fn: () => void, o?: { timeout: number }) => number;
    cancelIdleCallback?: (id: number) => void;
  };
  if (w.requestIdleCallback && w.cancelIdleCallback) {
    const id = w.requestIdleCallback(cb, { timeout });
    return () => w.cancelIdleCallback!(id);
  }
  const id = window.setTimeout(cb, 120);
  return () => window.clearTimeout(id);
}
