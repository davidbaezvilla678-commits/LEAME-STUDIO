import React from "react";
import { AbsoluteFill } from "remotion";
import { Blur, useF } from "./blur";
import { Destello, Etiqueta } from "./piezas";
import { BASE, E, FONT, K, lerp, S, SERVICIO } from "./tema";

/* ── 12–21 s · "contamos." fija y una rueda 3D con los servicios ─────── */
const SERV = ["Branding", "Marketing", "Social media", "Content creation", "Dirección creativa"];
const DETALLE = ["Paleta de color", "Estrategia de comunicación", "Feed de Instagram", "Fotografía y piezas", "Visión integral de marca"];

const CY = 720; // centro vertical de la rueda
const R = 210; // radio del cilindro
const PASO = 36; // grados entre renglones (10 renglones = 2 vueltas de servicios)

/* posición de la rueda (en renglones) según el cuadro */
const posicion = (k: number) => {
  let p = lerp(k, [0, 16], [-3, 0], E.out);
  for (let i = 1; i < 5; i++) p += lerp(k, [i * SERVICIO - 6, i * SERVICIO + 6], [0, 1], E.move);
  return p;
};
const activo = (k: number) => Math.min(4, Math.max(0, Math.floor((k + 6) / SERVICIO)));

const Rueda: React.FC = () => {
  const k = useF();
  const pos = posicion(k);
  return (
    <div style={{ position: "absolute", left: 560, top: CY, width: 380, perspective: 1200 }}>
      {Array.from({ length: 10 }, (_, j) => {
        let th = (j - pos) * PASO;
        th = ((((th + 180) % 360) + 360) % 360) - 180;
        if (Math.abs(th) > 84) return null;
        const rad = (th * Math.PI) / 180;
        const w = Math.max(0, 1 - Math.abs(th) / PASO);
        return (
          <div
            key={j}
            style={{
              position: "absolute",
              left: 0,
              top: -30,
              height: 60,
              display: "flex",
              alignItems: "center",
              whiteSpace: "nowrap",
              fontFamily: FONT.sans,
              fontWeight: 500,
              fontSize: 46,
              color: K.hueso,
              opacity: (0.28 + 0.72 * w) * Math.cos(rad) ** 0.6,
              transform: `translateY(${Math.sin(rad) * R}px) translateZ(${(Math.cos(rad) - 1) * R}px) rotateX(${-th}deg) scale(${1 + 0.08 * w})`,
              transformOrigin: "0 50%",
            }}
          >
            {SERV[j % 5]}
          </div>
        );
      })}
    </div>
  );
};

/* ── detalles de cada servicio ── */
const Paleta: React.FC<{ d: number }> = ({ d }) => {
  const cols = [
    { c: K.lacre, n: "Lacre" },
    { c: K.arena, n: "Arena" },
    { c: K.hueso, n: "Hueso" },
    { c: K.tinta, n: "Tinta" },
  ];
  return (
    <div style={{ position: "absolute", left: 150, top: 1110, display: "flex", gap: 40 }}>
      {cols.map((c, i) => {
        const p = lerp(d, [6 + i * 3, 16 + i * 3], [0, 1], E.out);
        return (
          <div key={c.n} style={{ width: 150, display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
            <div style={{ width: 150, height: 150, borderRadius: "50%", background: c.c, border: `2px solid ${K.lineaClara}`, transform: `scale(${p})` }} />
            <div style={{ fontFamily: FONT.sans, fontSize: 28, letterSpacing: "0.12em", textTransform: "uppercase", color: K.humo, opacity: p }}>{c.n}</div>
          </div>
        );
      })}
    </div>
  );
};

const Estrategia: React.FC<{ d: number }> = ({ d }) => {
  const nodos = ["Objetivo", "Mensaje", "Canal"];
  const xs = [150, 510, 870];
  const linea = lerp(d, [6, 30], [0, 1], E.move);
  return (
    <>
      <div style={{ position: "absolute", left: 150, top: 1179, width: 720 * linea, height: 2, background: K.lacreClaro }} />
      {nodos.map((n, i) => {
        const p = lerp(d, [6 + i * 11, 14 + i * 11], [0, 1], E.out);
        return (
          <React.Fragment key={n}>
            <div style={{ position: "absolute", left: xs[i] - 16, top: 1164, width: 32, height: 32, borderRadius: "50%", border: `3px solid ${K.lacreClaro}`, background: p > 0.5 ? K.lacreClaro : K.tinta, transform: `scale(${0.4 + 0.6 * p})` }} />
            <div style={{ position: "absolute", left: xs[i] - 150, width: 300, top: 1230, textAlign: "center", fontFamily: FONT.serif, fontSize: 48, color: K.hueso, opacity: p, transform: `translateY(${(1 - p) * 20}px)` }}>{n}</div>
          </React.Fragment>
        );
      })}
    </>
  );
};

const Feed: React.FC<{ d: number }> = ({ d }) => {
  const tiles = [K.lacre, K.hueso, K.arena, "line", K.lacre, K.hueso, K.arena, K.hueso, "line"];
  return (
    <div style={{ position: "absolute", left: 510 - 177, top: 1070, display: "grid", gridTemplateColumns: "repeat(3, 112px)", gap: 9 }}>
      {tiles.map((t, i) => {
        const p = lerp(d, [4 + i * 2, 12 + i * 2], [0, 1], E.out);
        const isLine = t === "line";
        return (
          <div
            key={i}
            style={{
              width: 112,
              height: 112,
              background: isLine ? "transparent" : t,
              border: isLine ? `2px solid ${K.lineaClara}` : undefined,
              display: "grid",
              placeItems: "center",
              opacity: p,
              transform: `scale(${0.6 + 0.4 * p})`,
              fontFamily: FONT.serif,
              fontStyle: "italic",
              fontSize: 54,
              color: t === K.lacre ? K.hueso : K.tinta,
            }}
          >
            {i === 0 ? <Destello size={40} color={K.hueso} /> : i === 4 ? "L" : i === 7 ? "Aa" : null}
          </div>
        );
      })}
    </div>
  );
};

const Camara: React.FC<{ d: number }> = ({ d }) => {
  const enfoque = lerp(d, [8, 20], [0, 1], E.move);
  const flash = d >= 26 && d < 32 ? lerp(d, [26, 32], [0.85, 0], E.lin) : 0;
  const L = 44;
  const box = { left: 210, top: 1070, w: 600, h: 340 };
  const esquina = (x: number, y: number, sx: number, sy: number) => (
    <div key={`${x}${y}`} style={{ position: "absolute", left: x, top: y, width: L, height: L, borderLeft: sx > 0 ? `3px solid ${K.hueso}` : undefined, borderRight: sx < 0 ? `3px solid ${K.hueso}` : undefined, borderTop: sy > 0 ? `3px solid ${K.hueso}` : undefined, borderBottom: sy < 0 ? `3px solid ${K.hueso}` : undefined, transform: `translate(${sx * (1 - lerp(d, [2, 12], [0, 1], E.out)) * -30}px, ${sy * (1 - lerp(d, [2, 12], [0, 1], E.out)) * -30}px)` }} />
  );
  const fs = 130 - 50 * enfoque;
  return (
    <div style={{ position: "absolute", left: box.left, top: box.top, width: box.w, height: box.h }}>
      {esquina(0, 0, 1, 1)}
      {esquina(box.w - L, 0, -1, 1)}
      {esquina(0, box.h - L, 1, -1)}
      {esquina(box.w - L, box.h - L, -1, -1)}
      {/* frasco de producto, en línea */}
      <svg width={box.w} height={box.h} style={{ position: "absolute", inset: 0 }}>
        <rect x={box.w / 2 - 22} y={88} width={44} height={26} fill="none" stroke={K.arena} strokeWidth={3} />
        <rect x={box.w / 2 - 58} y={114} width={116} height={150} rx={12} fill="none" stroke={K.arena} strokeWidth={3} />
        <text x={box.w / 2} y={204} textAnchor="middle" fill={K.arena} style={{ fontFamily: FONT.serif, fontStyle: "italic", fontSize: 56 }}>L</text>
      </svg>
      <div style={{ position: "absolute", left: box.w / 2 - fs / 2, top: 176 - fs / 2, width: fs, height: fs, border: `2px solid ${enfoque > 0.98 ? K.lacreClaro : K.hueso}` }} />
      <div style={{ position: "absolute", left: 22, top: 20, display: "flex", alignItems: "center", gap: 10, fontFamily: FONT.sans, fontWeight: 500, fontSize: 24, letterSpacing: "0.14em", color: K.hueso }}>
        <span style={{ width: 14, height: 14, borderRadius: "50%", background: K.lacreClaro, opacity: Math.floor(d / 6) % 2 ? 0.3 : 1 }} />
        REC
      </div>
      <div style={{ position: "absolute", right: 22, bottom: 18, fontFamily: FONT.sans, fontSize: 24, letterSpacing: "0.1em", color: K.humo }}>1/125 · f2.8 · ISO 200</div>
      <div style={{ position: "absolute", inset: 0, background: K.hueso, opacity: flash }} />
    </div>
  );
};

const Vision: React.FC<{ d: number }> = ({ d }) => {
  const c = lerp(d, [4, 22], [0, 1], E.move);
  return (
    <svg width={1080} height={420} style={{ position: "absolute", left: 0, top: 1040 }}>
      {[60, 110, 160].map((r, i) => (
        <circle key={r} cx={510} cy={200} r={r * (2.2 - 1.2 * c)} fill="none" stroke={i === 0 ? K.lacreClaro : K.hueso} strokeOpacity={i === 0 ? 1 : 0.5} strokeWidth={2} opacity={c} />
      ))}
      <path d={`M ${510 - 200 * c} 200 H ${510 + 200 * c} M 510 ${200 - 200 * c} V ${200 + 200 * c}`} stroke={K.hueso} strokeOpacity={0.35} strokeWidth={2} />
      <g transform={`translate(510 200) scale(${lerp(d, [18, 28], [0, 1], E.out)}) rotate(${d * 3})`}>
        <path d="M0 -26 C2.3 -7.3 7.3 -2.3 26 0 C7.3 2.3 2.3 7.3 0 26 C-2.3 7.3 -7.3 2.3 -26 0 C-7.3 -2.3 -2.3 -7.3 0 -26Z" fill={K.lacreClaro} />
      </g>
    </svg>
  );
};

const DETALLES = [Paleta, Estrategia, Feed, Camara, Vision];

const Escena: React.FC = () => {
  const k = useF();
  const a = activo(k);
  const entra = lerp(k, [0, 12], [0, 1], E.out);
  return (
    <AbsoluteFill style={{ background: K.tinta }}>
      {/* anillos de fondo (continúan de la escena anterior) */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.6 }}>
        {[300, 420].map((r, i) => (
          <circle key={r} cx={720} cy={CY} r={r} fill="none" stroke={K.lineaClara} strokeWidth={2} strokeDasharray={i ? "3 14" : undefined} transform={`rotate(${k * (i ? 0.3 : -0.2)} 720 ${CY})`} />
        ))}
      </svg>

      {/* encabezado */}
      <Etiqueta color={K.arena} style={{ position: "absolute", left: S.left, top: 290, opacity: entra }}>
        Servicios
      </Etiqueta>
      <div style={{ position: "absolute", right: 1080 - S.right, top: 288, fontFamily: FONT.sans, fontWeight: 500, fontSize: 28, letterSpacing: "0.14em", color: K.hueso, opacity: entra, fontVariantNumeric: "tabular-nums" }}>
        0{a + 1} / 05
      </div>
      <div style={{ position: "absolute", left: S.left, top: 345, width: 860, height: 2, background: K.lineaClara }} />
      <div style={{ position: "absolute", left: S.left, top: 345, width: 860 * lerp(k, [0, 270], [0, 1], E.lin), height: 2, background: K.lacreClaro }} />

      {/* contamos. */}
      <div
        style={{
          position: "absolute",
          left: S.left,
          top: CY + 23 - BASE * 100,
          fontFamily: FONT.serif,
          fontStyle: "italic",
          fontSize: 100,
          lineHeight: 1,
          color: K.hueso,
          opacity: entra,
          filter: entra < 1 ? `blur(${(1 - entra) * 12}px)` : undefined,
          transform: `scale(${1.2 - 0.2 * entra})`,
          transformOrigin: "0 50%",
        }}
      >
        contamos.
      </div>
      <div style={{ position: "absolute", left: 528, top: CY - 8, width: 16, height: 16, borderRadius: "50%", background: K.lacreClaro, transform: `scale(${entra})` }} />

      <Rueda />

      {/* detalle del servicio activo */}
      {DETALLES.map((D, i) => {
        const d = k - i * SERVICIO;
        if (d < -6 || (i < 4 && d >= SERVICIO)) return null;
        const vis = lerp(d, [-2, 6], [0, 1], E.out) * (i < 4 ? lerp(d, [SERVICIO - 8, SERVICIO], [1, 0], E.in) : 1);
        return (
          <AbsoluteFill key={i} style={{ opacity: vis, transform: `translateY(${(1 - vis) * 30}px)` }}>
            <Etiqueta color={K.arena} style={{ position: "absolute", left: 0, width: 1020, textAlign: "center", top: 990 }}>
              {DETALLE[i]}
            </Etiqueta>
            <D d={d} />
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};

export const Servicios: React.FC = () => {
  const k = useF();
  /* desenfoque mientras gira la rueda */
  const gira = k < 18 || [1, 2, 3, 4].some((i) => Math.abs(k - i * SERVICIO) <= 7);
  return (
    <Blur on={gira} samples={8} shutter={0.7}>
      <Escena />
    </Blur>
  );
};
