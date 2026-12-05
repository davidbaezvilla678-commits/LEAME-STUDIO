import React from "react";
import { AbsoluteFill } from "remotion";
import { Blur, useF } from "./blur";
import { BASE, CAP, E, FONT, K, lerp, S, W, XH } from "./tema";
import { Matasellos } from "./piezas";

/* ── 0–6 s · "Hola." con guías de diseño + máquina de escribir ──────── */

const HOLA = 340; // px
const HOLA_W = 809; // ancho medido de "Hola." en Bodoni Moda
const HOLA_X = 510 - HOLA_W / 2;
const LINEA_BASE = 1060;
const TIPO = 110; // tamaño de la máquina de escribir

/* Guía horizontal con su nombre. */
const Guia: React.FC<{ y: number; p: number; label: string; o?: number }> = ({ y, p, label, o = 1 }) => (
  <>
    <div style={{ position: "absolute", left: 0, top: y, width: W, height: 2, background: K.lineaV, transform: `scaleX(${p})`, transformOrigin: "0 0", opacity: o }} />
    <div
      style={{
        position: "absolute",
        left: 14,
        top: y - 30,
        fontFamily: FONT.sans,
        fontSize: 20,
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        color: K.suaveV,
        opacity: lerp(p, [0.6, 1], [0, 1]) * o,
      }}
    >
      {label}
    </div>
  </>
);

/* Regla superior que se desliza lento (siempre hay algo en movimiento). */
const Regla: React.FC<{ f: number; o: number }> = ({ f, o }) => (
  <div style={{ position: "absolute", left: -80 - ((f * 1.2) % 40), top: 170, width: W + 200, height: 40, opacity: o }}>
    {Array.from({ length: 34 }, (_, i) => (
      <div key={i} style={{ position: "absolute", left: i * 40, bottom: 0, width: 2, height: i % 5 === 0 ? 28 : 12, background: K.lineaV }} />
    ))}
  </div>
);

const Cursor: React.FC<{ f: number; typing: boolean; size: number }> = ({ f, typing, size }) => (
  <span
    style={{
      display: "inline-block",
      width: 6,
      height: size * 0.92,
      marginLeft: size * 0.06,
      background: K.vino,
      transform: `translateY(${size * 0.14}px)`,
      opacity: typing || Math.floor(f / 8) % 2 === 0 ? 1 : 0,
    }}
  />
);

/* Texto que se escribe; devuelve cuántas letras se ven. */
const letras = (f: number, start: number, n: number, per = 2) => Math.max(0, Math.min(n, Math.floor((f - start) / per) + 1));

const Escena: React.FC = () => {
  const f = useF();
  const k = f - 60; // 0 = segundo 2
  const zoom = 1 + f * 0.0003;

  /* Guías: se dibujan al inicio y saltan a las medidas de la máquina de escribir. */
  const g = (d: number) => lerp(f, [d, d + 14], [0, 1], E.move);
  const ajuste = lerp(k, [-4, 8], [0, 1], E.move);
  const size = HOLA + (TIPO - HOLA) * ajuste;
  const capY = LINEA_BASE - CAP * size;
  const xY = LINEA_BASE - XH * size;
  const guiasFuera = lerp(k, [100, 114], [1, 0], E.lin);

  /* "Hola.": sube letra por letra y sale hacia arriba. */
  const sel = lerp(f, [16, 26], [0, 1], E.move);
  const selFuera = lerp(f, [44, 52], [1, 0], E.in);

  /* Máquina de escribir. */
  const t1 = "Somos LÉAME";
  const t2 = "Creative Studio";
  const t3 = "Querétaro";
  let linea1 = "";
  let typing = false;
  if (k >= 2 && k < 40) {
    const n = letras(k, 2, t1.length);
    linea1 = t1.slice(0, n);
    typing = n < t1.length;
  } else if (k >= 40 && k < 52) {
    const n = Math.max(0, t1.length - (k - 40));
    linea1 = t1.slice(0, n);
    typing = true;
  } else if (k >= 52) {
    const n = letras(k, 52, t2.length);
    linea1 = t2.slice(0, n);
    typing = n < t2.length;
  }
  const n3 = k >= 86 ? letras(k, 86, t3.length) : 0;
  const enLinea2 = k >= 84;
  const salida = lerp(k, [106, 118], [0, 1], E.in);

  return (
    <AbsoluteFill style={{ background: K.crema }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
        <Regla f={f} o={g(0) * guiasFuera} />
        {/* márgenes */}
        {[S.left, S.right].map((x) => (
          <div key={x} style={{ position: "absolute", left: x, top: 0, width: 2, height: 1920, background: K.lineaV, transform: `scaleY(${g(0)})`, transformOrigin: "0 0", opacity: guiasFuera }} />
        ))}
        <Guia y={capY} p={g(3)} label="Cap" o={guiasFuera} />
        <Guia y={xY} p={g(6)} label="X" o={guiasFuera} />
        <Guia y={LINEA_BASE} p={g(9)} label="Base" o={guiasFuera} />

        {/* Hola. */}
        {f < 60 && (
          <div style={{ position: "absolute", left: HOLA_X, top: LINEA_BASE - BASE * HOLA, display: "flex", fontFamily: FONT.serif, fontSize: HOLA, lineHeight: 1, color: K.vino }}>
            {"Hola.".split("").map((l, i) => {
              const entra = lerp(f, [i * 2, i * 2 + 14], [1, 0], E.out);
              const sale = lerp(f, [44 + i * 1.5, 56 + i * 1.5], [0, 1], E.in);
              return (
                <span key={i} style={{ display: "inline-block", overflow: "hidden", paddingTop: 40, marginTop: -40, paddingBottom: 90, marginBottom: -90 }}>
                  <span style={{ display: "inline-block", transform: `translateY(${entra * 110 - sale * 130}%)`, color: i === 4 ? K.vino : K.vino }}>{l}</span>
                </span>
              );
            })}
          </div>
        )}

        {/* caja de selección, como en un programa de diseño */}
        {f < 56 && sel > 0 && (
          <div
            style={{
              position: "absolute",
              left: HOLA_X - 14,
              top: LINEA_BASE - CAP * HOLA - 14,
              width: HOLA_W + 28,
              height: CAP * HOLA + 28,
              border: `2px solid ${K.vino}`,
              opacity: sel * selFuera,
              transform: `scale(${0.96 + 0.04 * sel})`,
            }}
          >
            {[
              [0, 0], [50, 0], [100, 0], [0, 100], [50, 100], [100, 100], [0, 50], [100, 50],
            ].map(([x, y], i) => (
              <div key={i} style={{ position: "absolute", left: `${x}%`, top: `${y}%`, width: 14, height: 14, marginLeft: -8, marginTop: -8, background: K.crema, border: `2px solid ${K.vino}` }} />
            ))}
            <div style={{ position: "absolute", left: "50%", top: "100%", marginTop: 18, transform: "translateX(-50%)", background: K.vino, color: K.crema, fontFamily: FONT.sans, fontWeight: 500, fontSize: 24, letterSpacing: "0.06em", padding: "4px 12px", whiteSpace: "nowrap" }}>
              {HOLA_W} × {Math.round(CAP * HOLA)}
            </div>
          </div>
        )}

        {/* máquina de escribir */}
        {k >= 0 && (
          <div style={{ position: "absolute", left: S.left, top: LINEA_BASE - BASE * TIPO, opacity: 1 - salida, transform: `translateY(${-salida * 90}px)` }}>
            <div style={{ fontFamily: FONT.serif, fontSize: TIPO, lineHeight: 1, color: K.vino, whiteSpace: "nowrap", height: TIPO }}>
              {linea1}
              {!enLinea2 && <Cursor f={k} typing={typing} size={TIPO} />}
            </div>
            <div style={{ fontFamily: FONT.serif, fontStyle: "italic", fontSize: TIPO, lineHeight: 1, color: K.vino, whiteSpace: "nowrap", marginTop: 26, height: TIPO }}>
              {t3.slice(0, n3)}
              {enLinea2 && <Cursor f={k} typing={n3 < t3.length} size={TIPO} />}
            </div>
            <div style={{ marginTop: 34, fontFamily: FONT.sans, fontSize: 26, letterSpacing: "0.2em", color: K.suaveV, opacity: lerp(k, [98, 106], [0, 1]) }}>
              20.59° N · 100.39° O
            </div>
          </div>
        )}
        {/* matasellos de la marca: entra girando con la máquina de escribir */}
        <div
          style={{
            position: "absolute",
            left: 700,
            top: 1260,
            opacity: 1 - salida,
            transform: `scale(${lerp(k, [56, 68], [0, 1], E.out)}) rotate(${(1 - lerp(k, [56, 70], [0, 1])) * -90}deg)`,
          }}
        >
          <Matasellos id="inicio" size={220} rotate={f * 1.2} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Inicio: React.FC = () => {
  const f = useF();
  /* desenfoque sólo cuando hay movimiento rápido */
  const rapido = (f >= 0 && f < 14) || (f >= 42 && f < 62) || (f >= 164 && f < 180);
  return (
    <Blur on={rapido} samples={6}>
      <Escena />
    </Blur>
  );
};
