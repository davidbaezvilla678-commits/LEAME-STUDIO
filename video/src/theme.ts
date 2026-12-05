import { Easing, interpolate } from "remotion";

/* ── Identidad (copiada de la landing: src/app/globals.css) ─────────── */
export const C = {
  vino: "#4a1a1c",
  profundo: "#35100f",
  crema: "#f1ebe3",
  papel: "#fbf8f4",
  rosa: "#d6a59f",
  tinta: "#2b1514",
  fibra: "#e6d9cc",
};

export const F = {
  display: '"Bodoni Moda", "Bodoni 72", Didot, serif',
  script: '"Pinyon Script", cursive',
  sans: '"Jost", Futura, sans-serif',
};

/* ── Formato ─────────────────────────────────────────────────────────── */
export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const DURATION = 35 * FPS; // 1050 cuadros

/* Ritmo: 115.4 BPM → un golpe cada 15.6 cuadros (0.52 s).
   Cada servicio dura exactamente 5 golpes (2.6 s). Si la música que
   elijan va entre 110 y 120 BPM, los cortes caen cerca del pulso. */
export const BPM = 115.4;
export const BEAT = (60 / BPM) * FPS;
export const beat = (n: number) => Math.round(n * BEAT);

/* Zona segura de Reels: sin texto en los 250 px de arriba, los 420 px de
   abajo (descripción y botones) ni los 140 px de la derecha (íconos). */
export const SAFE = { top: 250, bottom: H - 420, left: 80, right: W - 140 };
export const SAFE_W = SAFE.right - SAFE.left;
export const SAFE_CX = (SAFE.left + SAFE.right) / 2; // 510

/* ── Línea de tiempo (cuadros) ───────────────────────────────────────── */
const svc = (i: number) => 270 + i * 78;
export const T = {
  sobre: [0, 90],
  historia: [90, 180],
  promesa: [180, 270],
  branding: [svc(0), svc(1)],
  marketing: [svc(1), svc(2)],
  social: [svc(2), svc(3)],
  contenido: [svc(3), svc(4)],
  direccion: [svc(4), svc(5)], // termina en 660
  conceptos: [660, 840],
  proceso: [840, 930],
  cierre: [930, 1050],
} as const;

/* ── Utilidades de animación ─────────────────────────────────────────── */
export const out = Easing.bezier(0.22, 1, 0.36, 1); // salida suave
export const inOut = Easing.bezier(0.65, 0, 0.35, 1);
export const accel = Easing.bezier(0.55, 0, 0.9, 0.4);

export const ip = (
  f: number,
  input: number[],
  output: number[],
  easing: (t: number) => number = out,
) =>
  interpolate(f, input, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

/* Borde de papel rasgado (misma idea que Envelope.tsx de la landing):
   una línea quebrada con picos irregulares a partir de una semilla fija. */
export function tornLine(seed: number, y: number, amp: number, step = 24) {
  let s = seed;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const pts: [number, number][] = [];
  for (let x = 0; x <= W + step; x += step) {
    pts.push([Math.min(x, W), y + (rnd() - 0.5) * 2 * amp]);
  }
  return pts;
}
export const poly = (pts: [number, number][]) =>
  `polygon(${pts.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(",")})`;
