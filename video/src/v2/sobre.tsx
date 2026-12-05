import React from "react";
import { AbsoluteFill } from "remotion";
import { useF } from "./blur";
import { Destello, Icono, Logo, Sello } from "./piezas";
import { BASE, E, FONT, K, lerp, rasgado } from "./tema";

/* ── 6–8 s · una línea dibuja un sobre, se abre y sale el logo ──────── */
const X0 = 190;
const X1 = 830;
const Y0 = 760;
const Y1 = 1180;
const SW = X1 - X0;
const SH = Y1 - Y0;
const CXS = (X0 + X1) / 2;

const TORN = rasgado(7, 240, 780, 0, 9, 22);

export const Sobre: React.FC = () => {
  const k = useF();
  const dibujo = lerp(k, [0, 14], [0, 1], E.move);
  const tapaDibujo = lerp(k, [8, 16], [0, 1], E.move);
  const sello = lerp(k, [14, 20], [0, 1], E.out);
  const abre = lerp(k, [21, 31], [0, 180], E.move);
  const selloFuera = lerp(k, [21, 25], [1, 0], E.in);
  const sube = lerp(k, [25, 40], [0, 1], E.out);
  const wipe = lerp(k, [47, 60], [0, 1450], E.in);
  const zoom = 1 + lerp(k, [40, 60], [0, 0.08], E.in);

  /* tarjeta con borde superior rasgado */
  const cardTop = Y0 + 30 - sube * 360;
  const cardPath = `M ${TORN.map(([x, y]) => `${x} ${y}`).join(" L ")} L 780 340 L 240 340 Z`;

  return (
    <AbsoluteFill style={{ background: K.hueso }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "510px 900px" }}>
        {/* borde superior trasero */}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <path d={`M ${X0} ${Y0} L ${X1} ${Y0}`} stroke={K.lacre} strokeWidth={4} fill="none" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - tapaDibujo} />
        </svg>

        {/* tapa abierta (detrás de la tarjeta) */}
        {abre > 90 && <Tapa abre={abre} p={tapaDibujo} />}

        {/* tarjeta (oculta mientras el sobre está cerrado) */}
        <div style={{ position: "absolute", left: 0, top: cardTop, width: 1080, height: 340, opacity: k >= 22 ? 1 : 0 }}>
          <svg width={1080} height={340} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <path d={cardPath} fill={K.hueso} stroke={K.lacre} strokeWidth={3} />
          </svg>
          <div style={{ position: "absolute", left: 0, width: 1080, top: 96, display: "flex", justifyContent: "center" }}>
            <Logo size={104} color={K.tinta} sub={0} />
          </div>
        </div>

        {/* bolsillo frontal */}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <path
            d={`M ${X0} ${Y0 + SH * 0.3} L ${CXS} ${Y0 + SH * 0.66} L ${X1} ${Y0 + SH * 0.3} L ${X1} ${Y1} L ${X0} ${Y1} Z`}
            fill={K.hueso}
            opacity={dibujo > 0.99 ? 1 : 0}
          />
          {/* contorno: nace en el centro de la base y sube por los lados */}
          {[-1, 1].map((s) => (
            <path
              key={s}
              d={`M ${CXS} ${Y1} L ${s < 0 ? X0 : X1} ${Y1} L ${s < 0 ? X0 : X1} ${Y0}`}
              stroke={K.lacre}
              strokeWidth={4}
              fill="none"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset={1 - dibujo}
            />
          ))}
          <path
            d={`M ${X0} ${Y0 + SH * 0.3} L ${CXS} ${Y0 + SH * 0.66} L ${X1} ${Y0 + SH * 0.3}`}
            stroke={K.lacre}
            strokeWidth={2}
            fill="none"
            opacity={lerp(k, [24, 30], [0, 1])}
          />
        </svg>

        {/* tapa cerrada (encima de todo) */}
        {abre <= 90 && <Tapa abre={abre} p={tapaDibujo} />}

        {/* sello */}
        <div
          style={{
            position: "absolute",
            left: CXS - 46,
            top: Y0 + SH * 0.56 - 46,
            transform: `scale(${sello * (1 + (1 - selloFuera) * 0.5)})`,
            opacity: selloFuera,
          }}
        >
          <Sello size={92} />
        </div>

        <Destello size={44} style={{ position: "absolute", left: 800, top: 560, transform: `scale(${lerp(k, [38, 46], [0, 1])}) rotate(${k * 3}deg)` }} />
      </AbsoluteFill>

      {/* corte a la escena oscura: círculo que crece desde el centro */}
      {wipe > 0 && <AbsoluteFill style={{ background: K.tinta, clipPath: `circle(${wipe}px at 510px 900px)` }} />}
    </AbsoluteFill>
  );
};

const Tapa: React.FC<{ abre: number; p: number }> = ({ abre, p }) => (
  <div
    style={{
      position: "absolute",
      left: X0,
      top: Y0,
      width: SW,
      height: SH * 0.58,
      transformOrigin: "50% 0",
      transform: `perspective(1400px) rotateX(${abre}deg)`,
    }}
  >
    <svg width={SW} height={SH * 0.58} style={{ overflow: "visible" }}>
      <path
        d={`M 0 0 L ${SW / 2} ${SH * 0.56} L ${SW} 0`}
        fill={p > 0.99 ? K.hueso : "none"}
        stroke={K.lacre}
        strokeWidth={4}
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray="1"
        strokeDashoffset={1 - p}
      />
    </svg>
  </div>
);

/* ── 8–12 s · fondo oscuro, círculos concéntricos y palabras ───────── */
const ORBITA = ["pluma", "sobre", "camara", "ojo", "cuadricula"];

export const Historia: React.FC = () => {
  const k = useF();
  const sale = lerp(k, [104, 120], [0, 1], E.in);
  const palabras: { t: string; at: number; line: number; italic?: boolean }[] = [
    { t: "Cada", at: 6, line: 0 },
    { t: "marca", at: 21, line: 0 },
    { t: "tiene", at: 36, line: 1 },
    { t: "una", at: 51, line: 1 },
    { t: "historia.", at: 66, line: 2, italic: true },
  ];
  const lineas = [
    { base: 860, size: 120 },
    { base: 1000, size: 120 },
    { base: 1170, size: 150 },
  ];
  return (
    <AbsoluteFill style={{ background: K.tinta }}>
      <AbsoluteFill style={{ transform: `scale(${1 + k * 0.0006 + sale * 0.5})`, opacity: 1 - sale, transformOrigin: "510px 960px" }}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          {[150, 260, 370, 480, 590].map((r, i) =>
            i % 2 ? (
              <circle key={r} cx={510} cy={960} r={r} fill="none" stroke={K.lineaClara} strokeWidth={2} strokeDasharray="3 14" transform={`rotate(${k * 0.4} 510 960)`} opacity={lerp(k, [i * 3, i * 3 + 12], [0, 1])} />
            ) : (
              <circle key={r} cx={510} cy={960} r={r} fill="none" stroke={K.lineaClara} strokeWidth={2} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - lerp(k, [i * 3, i * 3 + 20], [0, 1], E.move)} transform="rotate(-90 510 960)" />
            ),
          )}
        </svg>

        {/* iconos en órbita */}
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
                background: K.tinta,
                border: `2px solid ${K.lineaClara}`,
                display: "grid",
                placeItems: "center",
                transform: `scale(${p})`,
              }}
            >
              <Icono name={name} size={44} color={K.hueso} />
            </div>
          );
        })}
        {[0, 1].map((i) => {
          const a = ((i * 180 + 60 - k * 0.8) * Math.PI) / 180;
          return (
            <Destello
              key={i}
              size={30}
              color={K.lacreClaro}
              style={{ position: "absolute", left: 510 + Math.cos(a) * 370 - 15, top: 960 + Math.sin(a) * 370 - 15, transform: `scale(${lerp(k, [20, 30], [0, 1])}) rotate(${k * 2}deg)` }}
            />
          );
        })}

        {/* palabras */}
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
              color: K.hueso,
            }}
          >
            {palabras
              .filter((w) => w.line === li)
              .map((w) => {
                const p = lerp(k, [w.at, w.at + 9], [0, 1], E.out);
                return (
                  <span
                    key={w.t}
                    style={{
                      display: "inline-block",
                      fontStyle: w.italic ? "italic" : "normal",
                      color: w.italic ? K.lacreClaro : K.hueso,
                      opacity: p,
                      filter: p < 1 ? `blur(${(1 - p) * 14}px)` : undefined,
                      transform: `scale(${1.25 - 0.25 * p})`,
                    }}
                  >
                    {w.t}
                  </span>
                );
              })}
          </div>
        ))}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
