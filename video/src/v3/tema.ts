import { Easing, interpolate } from "remotion";

/* ── Versión 3 · "Hola." con la identidad real de LÉAME ──────────────
   Colores copiados de la landing (src/app/globals.css). El rosa solo se
   usa para texto sobre fondos oscuros, igual que en la web. */
export const K = {
  vino: "#4a1a1c",
  profundo: "#35100f",
  crema: "#f1ebe3",
  papel: "#fbf8f4",
  rosa: "#d6a59f",
  tinta: "#2b1514",
  fibra: "#e6d9cc",
  lineaV: "rgba(74,26,28,0.16)", // guías sobre crema
  lineaC: "rgba(241,235,227,0.16)", // guías sobre vino
  suaveV: "rgba(74,26,28,0.72)", // texto secundario sobre crema
  suaveC: "rgba(241,235,227,0.7)", // texto secundario sobre vino
};

export const FONT = {
  serif: '"Bodoni Moda", "Bodoni 72", Didot, serif',
  script: '"Pinyon Script", cursive',
  sans: '"Jost", Futura, sans-serif',
};

export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const DUR = 30 * FPS; // 900 cuadros

/* 120 BPM → un golpe cada 15 cuadros exactos. */
export const BEAT = 15;

/* Zona segura de Reels. */
export const S = { top: 250, bottom: H - 420, left: 80, right: W - 140 };
export const CX = (S.left + S.right) / 2; // 510

/* Métricas de Bodoni Moda (por em) para colocar guías sobre la letra:
   con line-height 1, la línea base queda a 0.865 em del borde superior. */
export const BASE = 0.865;
export const CAP = 0.75;
export const XH = 0.46;

/* Un solo sistema de curvas: arranque lento y aceleración marcada. */
export const E = {
  move: Easing.bezier(0.83, 0, 0.17, 1),
  out: Easing.bezier(0.16, 1, 0.3, 1),
  in: Easing.bezier(0.7, 0, 0.84, 0),
  lin: (t: number) => t,
};

export const lerp = (f: number, i: number[], o: number[], e: (t: number) => number = E.out) =>
  interpolate(f, i, o, { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });

/* Línea de tiempo (cuadros). */
export const TL = {
  inicio: [0, 180], // Hola + máquina de escribir
  sobre: [180, 240],
  historia: [240, 360],
  rueda: [360, 630], // 5 servicios × 54 cuadros (1.8 s)
  conceptos: [630, 750],
  reticula: [750, 810],
  cierre: [810, 900],
} as const;
export const SERVICIO = 54;

export const STAMP_TXT = "Ideas speak louder here · Think LÉAME ·"; // brand.stamp de la landing
export const TAGLINE = "Every brand has a story"; // brand.tagline

/* Borde rasgado: línea quebrada con semilla fija. */
export function rasgado(seed: number, x0: number, x1: number, y: number, amp: number, step = 18) {
  let s = seed;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const pts: [number, number][] = [];
  for (let x = x0; x <= x1; x += step) pts.push([x, y + (rnd() - 0.5) * 2 * amp]);
  pts[pts.length - 1][0] = x1;
  return pts;
}
