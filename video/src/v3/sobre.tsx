import React from "react";
import { AbsoluteFill } from "remotion";
import { useF } from "./blur";
import { Destello, Icono, Logo, Matasellos, SelloLacre } from "./piezas";
import { BASE, E, FONT, K, lerp, rasgado, STAMP_TXT, TAGLINE } from "./tema";

/* ── 6–8 s · el sobre de la landing: una línea lo dibuja, se rellena,
   se rompe el sello y sale la tarjeta con el logo ─────────────────── */
const X0 = 190;
const X1 = 830;
const Y0 = 900;
const Y1 = 1340;
const SW = X1 - X0;
const SH = Y1 - Y0;
const CXS = (X0 + X1) / 2;
const SOLAPA = "#e2d6ce"; // crema con un 10 % de vino, como la solapa de la web

const CW = 540;
const CH = 430;
const TORN = rasgado(7, 0, CW, 0, 8, 20);

export const Sobre: React.FC = () => {
  const k = useF();
  const dibujo = lerp(k, [0, 14], [0, 1], E.move);
  const papel = lerp(k, [12, 18], [0, 1], E.lin);
  const tapaDibujo = lerp(k, [6, 14], [0, 1], E.move);
  const sello = lerp(k, [14, 20], [0, 1], E.out);
  const abre = lerp(k, [21, 31], [0, 180], E.move);
  const cae = lerp(k, [21, 30], [0, 1], E.in);
  const sube = lerp(k, [25, 40], [0, 1], E.out);
  const sellito = lerp(k, [30, 40], [0, 1], E.out);
  const wipe = lerp(k, [48, 60], [0, 1450], E.in);
  const zoom = 1 + lerp(k, [36, 60], [0, 0.07], E.in);

  const cardTop = Y0 + 20 - sube * 380;
  const cardPath = `M ${TORN.map(([x, y]) => `${x} ${y}`).join(" L ")} L ${CW} ${CH} L 0 ${CH} Z`;
  const trazo = `rgba(241,235,227,${1 - papel * 0.75})`; // la línea crema se vuelve pliegue suave

  return (
    <AbsoluteFill style={{ background: K.vino }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "510px 1000px" }}>
        {/* interior del sobre */}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <rect x={X0} y={Y0} width={SW} height={SH} fill={K.crema} opacity={papel} />
          <path d={`M ${X0} ${Y0} L ${X1} ${Y0}`} stroke={trazo} strokeWidth={4} fill="none" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - tapaDibujo} />
        </svg>

        {abre > 90 && <Tapa abre={abre} p={tapaDibujo} papel={papel} />}

        {/* tarjeta de papel rasgado (como la del inicio de la web) */}
        <div style={{ position: "absolute", left: CXS - CW / 2, top: cardTop, width: CW, height: CH, opacity: k >= 22 ? 1 : 0 }}>
          <svg width={CW} height={CH} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <path d={cardPath} fill={K.fibra} transform="translate(0 -3)" />
            <path d={cardPath} fill={K.papel} />
          </svg>
          <div style={{ position: "absolute", left: 0, width: CW, top: 64, display: "flex", flexDirection: "column", alignItems: "center", color: K.vino }}>
            <Logo size={104} color={K.vino} />
            <div style={{ width: 70, height: 2, background: K.rosa, marginTop: 30 }} />
            <div style={{ fontFamily: FONT.script, fontSize: 58, lineHeight: 1.1, marginTop: 22, color: K.vino }}>{TAGLINE}</div>
          </div>
        </div>

        {/* bolsillo frontal */}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <path d={`M ${X0} ${Y0 + SH * 0.3} L ${CXS} ${Y0 + SH * 0.62} L ${X1} ${Y0 + SH * 0.3} L ${X1} ${Y1} L ${X0} ${Y1} Z`} fill={K.crema} opacity={papel} />
          <path d={`M ${X0} ${Y1} L ${CXS} ${Y0 + SH * 0.62} L ${X1} ${Y1}`} stroke={K.lineaV} strokeWidth={2} fill="none" opacity={papel} />
          {[-1, 1].map((s) => (
            <path
              key={s}
              d={`M ${CXS} ${Y1} L ${s < 0 ? X0 : X1} ${Y1} L ${s < 0 ? X0 : X1} ${Y0}`}
              stroke={trazo}
              strokeWidth={4}
              fill="none"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset={1 - dibujo}
            />
          ))}
        </svg>

        {abre <= 90 && <Tapa abre={abre} p={tapaDibujo} papel={papel} />}

        {/* sello de lacre: aparece, se rompe y cae */}
        <div
          style={{
            position: "absolute",
            left: CXS - 54,
            top: Y0 + SH * 0.6 - 54,
            transform: `translateY(${cae * cae * 500}px) rotate(${cae * 40}deg) scale(${sello})`,
            opacity: 1 - lerp(k, [26, 31], [0, 1]),
          }}
        >
          <SelloLacre size={108} />
        </div>

        {/* matasellos que gira, encima del sobre como en la web */}
        <div style={{ position: "absolute", left: 735, top: 440, transform: `scale(${sellito}) rotate(${(1 - sellito) * -120}deg)` }}>
          <Matasellos id="sobre" size={200} rotate={k * 1.6} />
        </div>
      </AbsoluteFill>

      {/* corte a la escena oscura: círculo vino profundo que crece */}
      {wipe > 0 && <AbsoluteFill style={{ background: K.profundo, clipPath: `circle(${wipe}px at 510px 1000px)` }} />}
    </AbsoluteFill>
  );
};

const Tapa: React.FC<{ abre: number; p: number; papel: number }> = ({ abre, p, papel }) => (
  <div style={{ position: "absolute", left: X0, top: Y0, width: SW, height: SH * 0.62, transformOrigin: "50% 0", transform: `perspective(1400px) rotateX(${abre}deg)` }}>
    <svg width={SW} height={SH * 0.62} style={{ overflow: "visible" }}>
      <path d={`M 0 0 L ${SW / 2} ${SH * 0.6} L ${SW} 0 Z`} fill={SOLAPA} opacity={papel} />
      <path
        d={`M 0 0 L ${SW / 2} ${SH * 0.6} L ${SW} 0`}
        fill="none"
        stroke={papel > 0.5 ? K.lineaV : K.crema}
        strokeWidth={papel > 0.5 ? 2 : 4}
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray="1"
        strokeDashoffset={1 - p}
      />
    </svg>
  </div>
);

/* ── 8–12 s · vino profundo, círculos, el matasellos como anillo y
   "Cada marca tiene una historia" palabra por palabra ─────────────── */
const ORBITA = ["pluma", "sobre", "camara", "ojo", "cuadricula"];

export const Historia: React.FC = () => {
  const k = useF();
  const sale = lerp(k, [104, 120], [0, 1], E.in);
  const palabras: { t: string; at: number; line: number; script?: boolean }[] = [
    { t: "Cada", at: 6, line: 0 },
    { t: "marca", at: 21, line: 0 },
    { t: "tiene", at: 36, line: 1 },
    { t: "una", at: 51, line: 1 },
    { t: "historia.", at: 66, line: 2, script: true },
  ];
  const lineas = [
    { base: 850, size: 116 },
    { base: 990, size: 116 },
    { base: 1190, size: 190 },
  ];
  const R_TXT = 600;
  const len = Math.round(2 * Math.PI * R_TXT);
  return (
    <AbsoluteFill style={{ background: K.profundo }}>
      <AbsoluteFill style={{ transform: `scale(${1 + k * 0.0006 + sale * 0.5})`, opacity: 1 - sale, transformOrigin: "510px 960px" }}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <defs>
            <path id="anillo-txt" d={`M ${510 - R_TXT} 960 a ${R_TXT} ${R_TXT} 0 1 1 ${2 * R_TXT} 0 a ${R_TXT} ${R_TXT} 0 1 1 ${-2 * R_TXT} 0`} />
          </defs>
          {[150, 260, 370, 480].map((r, i) =>
            i % 2 ? (
              <circle key={r} cx={510} cy={960} r={r} fill="none" stroke={K.lineaC} strokeWidth={2} strokeDasharray="3 14" transform={`rotate(${k * 0.4} 510 960)`} opacity={lerp(k, [i * 3, i * 3 + 12], [0, 1])} />
            ) : (
              <circle key={r} cx={510} cy={960} r={r} fill="none" stroke={K.lineaC} strokeWidth={2} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - lerp(k, [i * 3, i * 3 + 20], [0, 1], E.move)} transform="rotate(-90 510 960)" />
            ),
          )}
          {/* el texto del matasellos convertido en anillo */}
          <g transform={`rotate(${-k * 0.35} 510 960)`} opacity={lerp(k, [10, 24], [0, 1])}>
            <text fill={K.rosa} style={{ fontFamily: FONT.sans, fontWeight: 500, fontSize: 30, letterSpacing: "0.2em" }}>
              <textPath href="#anillo-txt" textLength={len} lengthAdjust="spacing">
                {`${STAMP_TXT} ${STAMP_TXT} ${STAMP_TXT} `.toUpperCase()}
              </textPath>
            </text>
          </g>
        </svg>

        {ORBITA.map((name, i) => {
          const a = ((i * 72 + 18 + k * 0.5) * Math.PI) / 180;
          const p = lerp(k, [8 + i * 4, 18 + i * 4], [0, 1], E.out);
          return (
            <div
              key={name}
              style={{
                position: "absolute",
                left: 510 + Math.cos(a) * 480 - 42,
                top: 960 + Math.sin(a) * 480 - 42,
                width: 84,
                height: 84,
                borderRadius: "50%",
                background: K.profundo,
                border: `2px solid ${K.lineaC}`,
                display: "grid",
                placeItems: "center",
                transform: `scale(${p})`,
              }}
            >
              <Icono name={name} size={44} color={K.crema} />
            </div>
          );
        })}
        {[0, 1].map((i) => {
          const a = ((i * 180 + 60 - k * 0.8) * Math.PI) / 180;
          return (
            <Destello
              key={i}
              size={30}
              color={K.rosa}
              style={{ position: "absolute", left: 510 + Math.cos(a) * 370 - 15, top: 960 + Math.sin(a) * 370 - 15, transform: `scale(${lerp(k, [20, 30], [0, 1])}) rotate(${k * 2}deg)` }}
            />
          );
        })}

        {lineas.map((ln, li) => (
          <div
            key={li}
            style={{
              position: "absolute",
              left: 0,
              width: 1020,
              top: ln.base - BASE * ln.size,
              display: "flex",
              justifyContent: "center",
              gap: ln.size * 0.28,
              fontFamily: FONT.serif,
              fontSize: ln.size,
              lineHeight: 1,
              color: K.crema,
            }}
          >
            {palabras
              .filter((w) => w.line === li)
              .map((w) => {
                const p = lerp(k, [w.at, w.at + 9], [0, 1], E.out);
                const m = lerp(k, [w.at, w.at + 18], [0, 1], E.lin);
                return (
                  <span
                    key={w.t}
                    style={{
                      display: "inline-block",
                      fontFamily: w.script ? FONT.script : FONT.serif,
                      color: w.script ? K.rosa : K.crema,
                      opacity: w.script ? 1 : p,
                      filter: !w.script && p < 1 ? `blur(${(1 - p) * 14}px)` : undefined,
                      transform: w.script ? undefined : `scale(${1.25 - 0.25 * p})`,
                      // la palabra en cursiva se escribe de izquierda a derecha
                      WebkitMaskImage: w.script ? `linear-gradient(90deg, #000 ${m * 110 - 10}%, transparent ${m * 110}%)` : undefined,
                      maskImage: w.script ? `linear-gradient(90deg, #000 ${m * 110 - 10}%, transparent ${m * 110}%)` : undefined,
                    }}
                  >
                    {w.t}
                  </span>
                );
              })}
          </div>
        ))}
      </AbsoluteFill>
      {/* sale hacia el crema de la escena de servicios */}
      <AbsoluteFill style={{ background: K.crema, opacity: lerp(k, [108, 120], [0, 1], E.in) }} />
    </AbsoluteFill>
  );
};
