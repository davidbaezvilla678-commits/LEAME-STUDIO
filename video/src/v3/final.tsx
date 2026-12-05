import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Blur, useF } from "./blur";
import { Destello, Etiqueta, Logo, Matasellos } from "./piezas";
import { BASE, CAP, E, FONT, K, lerp, S, W } from "./tema";

/* ── 21–25 s · franjas de color y conceptos del estudio ─────────────── */
const FRANJAS = [K.vino, K.rosa, K.crema, K.profundo, K.papel, K.vino];
const FH = 1920 / FRANJAS.length;

/* Barrido: las franjas entran, cubren todo en `cubre` y salen. */
const Franjas: React.FC<{ k: number; cubre: number; dir: 1 | -1 }> = ({ k, cubre, dir }) => {
  if (k < cubre - 24 || k > cubre + 20) return null;
  return (
    <>
      {FRANJAS.map((c, i) => {
        const d = i * 1.5;
        // entran escalonadas y la última llega justo en `cubre`; salen en el mismo orden
        const x =
          k < cubre
            ? lerp(k, [cubre - 23.5 + d, cubre - 7.5 + d], [-W * dir, 0], E.move)
            : lerp(k, [cubre + d, cubre + 12 + d], [0, W * dir], E.out);
        return <div key={i} style={{ position: "absolute", left: 0, top: i * FH - 1, width: W, height: FH + 2, background: c, transform: `translateX(${x}px)` }} />;
      })}
    </>
  );
};

const CONCEPTOS = [
  { img: "propuestas/aurora.jpg", nombre: "AurorA", tipo: "Concepto · Café", frase: "Transcend your ritual." },
  { img: "propuestas/mora.jpg", nombre: "Mōra Matcha", tipo: "Concepto · Matcha", frase: "A new kind of matcha ritual." },
];

const Concepto: React.FC<{ k: number; i: number }> = ({ k, i }) => {
  const c = CONCEPTOS[i];
  const rev = lerp(k, [0, 16], [0, 1], E.move);
  return (
    <AbsoluteFill style={{ background: K.crema }}>
      <Etiqueta color={K.vino} style={{ position: "absolute", left: S.left, top: 290 }}>
        Propuestas · Conceptos del estudio
      </Etiqueta>
      <div style={{ position: "absolute", left: S.left, top: 336, fontFamily: FONT.sans, fontSize: 30, color: K.suaveV }}>No son clientes, son nuestra forma de trabajar.</div>
      <div style={{ position: "absolute", left: 210, top: 420, width: 600, height: 750, overflow: "hidden", background: K.fibra, clipPath: `inset(${(1 - rev) * 100}% 0 0 0)` }}>
        <Img src={staticFile(c.img)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.14 - 0.1 * lerp(k, [0, 60], [0, 1], E.out)})` }} />
      </div>
      <div style={{ position: "absolute", left: 210, top: 1205, width: 600, display: "flex", justifyContent: "space-between", alignItems: "baseline", opacity: lerp(k, [8, 16], [0, 1]), transform: `translateY(${(1 - lerp(k, [8, 18], [0, 1])) * 24}px)` }}>
        <div style={{ fontFamily: FONT.serif, fontSize: 76, lineHeight: 1, color: K.vino, whiteSpace: "nowrap" }}>{c.nombre}</div>
        <div style={{ fontFamily: FONT.sans, fontWeight: 500, fontSize: 28, letterSpacing: "0.12em", color: K.suaveV, whiteSpace: "nowrap", flexShrink: 0 }}>0{i + 1} / 02</div>
      </div>
      <Etiqueta color={K.suaveV} size={26} style={{ position: "absolute", left: 210, top: 1310, opacity: lerp(k, [12, 20], [0, 1]) }}>
        {c.tipo}
      </Etiqueta>
      <div style={{ position: "absolute", left: 210, top: 1362, fontFamily: FONT.serif, fontStyle: "italic", fontSize: 40, color: K.vino, opacity: lerp(k, [16, 24], [0, 1]) }}>
        {c.frase}
      </div>
    </AbsoluteFill>
  );
};

const ConceptosEscena: React.FC = () => {
  const f = useF();
  const k = f - 20; // 0 = segundo 21 (las franjas ya cubren la pantalla)
  return (
    <AbsoluteFill>
      {k >= 0 && k < 60 && <Concepto k={k} i={0} />}
      {k >= 60 && k < 120 && <Concepto k={k - 60} i={1} />}
      <Franjas k={k} cubre={0} dir={1} />
      <Franjas k={k} cubre={60} dir={-1} />
      <Franjas k={k} cubre={120} dir={1} />
    </AbsoluteFill>
  );
};

export const Conceptos: React.FC = () => {
  const f = useF();
  const k = f - 20;
  const barre = [0, 60, 120].some((c) => Math.abs(k - c) <= 22);
  return (
    <Blur on={barre} samples={16} shutter={0.6}>
      <ConceptosEscena />
    </Blur>
  );
};

/* ── 25–30 s · el logo se construye sobre una retícula y cierre ─────── */
const LOGO = 190;
const LOGO_TOP = 760;
const LBASE = LOGO_TOP + BASE * LOGO;
const LCAP = LBASE - CAP * LOGO;
const LETRAS_X = [222, 366, 510, 654, 798]; // centros aproximados de L É A M E

export const Final: React.FC = () => {
  const k = useF(); // 0 = segundo 25
  const guias = lerp(k, [50, 62], [1, 0], E.in);
  const g = (d: number) => lerp(k, [d, d + 14], [0, 1], E.move);
  const relleno = lerp(k, [26, 40], [0, 1], E.move);
  const subeLogo = lerp(k, [58, 72], [0, -150], E.move);
  const zoom = 1 + k * 0.00025;

  /* cierre */
  const c = k - 60; // 0 = segundo 27
  const linea = lerp(c, [10, 18], [0, 1]);
  const boton = lerp(c, [18, 28], [0, 1], E.out);
  const mx = lerp(c, [30, 50], [960, 806], E.move);
  const my = lerp(c, [30, 50], [1560, 1192], E.move);
  const click = c >= 52 && c < 58;
  const pulsado = lerp(c, [52, 56], [0, 1], E.lin);
  const onda = lerp(c, [52, 72], [0, 1], E.out);

  return (
    <AbsoluteFill style={{ background: K.vino }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
        {/* retícula de 12 columnas */}
        {k < 64 &&
          Array.from({ length: 13 }, (_, i) => (
            <div key={`v${i}`} style={{ position: "absolute", left: S.left + (i * 860) / 12, top: 0, width: 2, height: 1920, background: K.lineaC, transform: `scaleY(${g(i * 0.6)})`, transformOrigin: i % 2 ? "0 100%" : "0 0", opacity: guias }} />
          ))}
        {k < 64 &&
          [LCAP, LBASE, LBASE - 0.46 * LOGO, LBASE + 160].map((y, i) => (
            <div key={`h${i}`} style={{ position: "absolute", left: 0, top: y, width: W, height: 2, background: i < 2 ? "rgba(214,165,159,.5)" : K.lineaC, transform: `scaleX(${g(3 + i * 2)})`, transformOrigin: "0 0", opacity: guias }} />
          ))}

        {/* círculos de construcción */}
        {k < 64 && (
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: guias }}>
            <circle cx={510} cy={(LCAP + LBASE) / 2} r={400} fill="none" stroke={K.lineaC} strokeWidth={2} strokeDasharray="4 12" transform={`rotate(${k * 0.6} 510 ${(LCAP + LBASE) / 2})`} />
            {LETRAS_X.map((x, i) => (
              <circle
                key={x}
                cx={x}
                cy={(LCAP + LBASE) / 2}
                r={84}
                fill="none"
                stroke={K.rosa}
                strokeWidth={2}
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset={1 - lerp(k, [8 + i * 2, 22 + i * 2], [0, 1], E.move)}
                transform={`rotate(-90 ${x} ${(LCAP + LBASE) / 2})`}
              />
            ))}
          </svg>
        )}

        {/* puntos de anclaje con manijas */}
        {k < 64 &&
          LETRAS_X.flatMap((x, i) =>
            [
              [x - 62, LCAP],
              [x + 62, LBASE],
            ].map(([ax, ay], j) => {
              const p = lerp(k, [14 + i * 2 + j, 20 + i * 2 + j], [0, 1], E.out);
              return (
                <React.Fragment key={`${i}${j}`}>
                  <div style={{ position: "absolute", left: ax - 34, top: ay - 1, width: 68 * p, height: 2, background: K.rosa, opacity: guias }} />
                  <div style={{ position: "absolute", left: ax - 8, top: ay - 8, width: 16, height: 16, background: K.vino, border: `2px solid ${K.rosa}`, transform: `scale(${p})`, opacity: guias }} />
                </React.Fragment>
              );
            }),
          )}
        {k < 64 && (
          <div style={{ position: "absolute", left: 510, top: LCAP - 80, transform: "translateX(-50%)", background: K.rosa, color: K.vino, fontFamily: FONT.sans, fontWeight: 500, fontSize: 24, letterSpacing: "0.06em", padding: "4px 12px", opacity: g(16) * guias }}>
            {LOGO} pt · 12 columnas
          </div>
        )}

        {/* logo */}
        <div style={{ position: "absolute", left: 0, width: 1020, top: LOGO_TOP, display: "flex", justifyContent: "center", opacity: lerp(k, [6, 14], [0, 1]), transform: `translateY(${subeLogo}px)` }}>
          <Logo size={LOGO} color={K.crema} relleno={relleno} sub={lerp(k, [36, 46], [0, 1])} />
        </div>

        {/* sello sobre el logo */}
        <div style={{ position: "absolute", left: 510 - 75, top: 410, transform: `scale(${lerp(c, [2, 12], [0, 1], E.out)}) rotate(${(1 - lerp(c, [2, 14], [0, 1])) * -40}deg)` }}>
          <Matasellos id="cierre" size={150} rotate={c * 1.5} />
        </div>

        {/* servicios en una línea */}
        <div style={{ position: "absolute", left: 0, width: 1020, top: 1000, display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
          <div style={{ width: 120 * linea, height: 2, background: K.rosa }} />
          <Etiqueta color={K.crema} size={27} style={{ letterSpacing: "0.22em", opacity: linea }}>
            Branding · Marketing · Contenido
          </Etiqueta>
        </div>

        {/* botón */}
        <div style={{ position: "absolute", left: 0, width: 1020, top: 1130, display: "flex", justifyContent: "center" }}>
          <div style={{ position: "relative", opacity: boton, transform: `translateY(${(1 - boton) * 30}px) scale(${1 - (click ? 0.04 : 0)})` }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: 999, border: `2px solid ${K.rosa}`, transform: `scale(${1 + onda * 0.25}, ${1 + onda * 0.7})`, opacity: c >= 52 ? 1 - onda : 0 }} />
            <div
              style={{
                padding: "30px 56px",
                borderRadius: 999,
                background: pulsado > 0.5 ? K.crema : K.rosa,
                color: K.vino,
                fontFamily: FONT.sans,
                fontWeight: 500,
                fontSize: 38,
                letterSpacing: "0.02em",
                whiteSpace: "nowrap",
              }}
            >
              Escríbenos <span style={{ opacity: 0.75 }}>@leame_creative</span>
            </div>
          </div>
        </div>

        {/* puntero */}
        {c >= 28 && (
          <svg width={54} height={54} viewBox="0 0 24 24" style={{ position: "absolute", left: mx, top: my, transform: `scale(${click ? 0.86 : 1})`, transformOrigin: "0 0" }}>
            <path d="M3 2 L3 19 L8 14.5 L11.5 22 L14.5 20.6 L11 13.3 L17.5 13 Z" fill={K.crema} stroke={K.vino} strokeWidth={1.4} strokeLinejoin="round" />
          </svg>
        )}

        <Destello size={46} color={K.rosa} style={{ position: "absolute", left: 858, top: 450, transform: `scale(${lerp(c, [8, 16], [0, 1]) * (0.85 + 0.15 * Math.sin(c / 5))}) rotate(${c * 2}deg)` }} />
        <div style={{ position: "absolute", left: 0, width: 1020, top: 1330, textAlign: "center", fontFamily: FONT.sans, fontSize: 26, letterSpacing: "0.24em", textTransform: "uppercase", color: K.suaveC, opacity: lerp(c, [24, 32], [0, 1]) }}>
          Querétaro · México
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
