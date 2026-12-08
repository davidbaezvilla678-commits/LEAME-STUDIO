import React, { useEffect, useState } from "react";
import {
  AbsoluteFill,
  Audio,
  continueRender,
  delayRender,
  Easing,
  Img,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import "@fontsource/bodoni-moda/400.css";
import "@fontsource/bodoni-moda/400-italic.css";
import "@fontsource/bodoni-moda/500.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import { Logo } from "../v3/piezas";
import { E, FONT, H, K, lerp, S, W } from "../v3/tema";

/* ── "Léeme antes de irte" · 30 s, 1080×1920, 30 fps ──────────────────
   Historia desde el cliente: alguien busca un café, el mapa lo lleva a
   tu pin, tu perfil no convence y se va con otro. Giro con el sobre y
   el mismo perfil con identidad (AurorA, concepto del estudio). Se
   entiende sin audio: todo el mensaje va en texto grande, dentro de la
   zona segura de Reels (S). */

export const DUR_LEEME = 900;

/* Música (pendiente, opcional): copia el archivo a
   video/public/audio/musica-leeme.mp3 y cambia null por esa ruta. */
const MUSICA: string | null = null;

const GRIS = { claro: "#e4e1de", medio: "#cfcac6", oscuro: "#a9a29d", texto: "#8d8580" };
const BLOQUE = "#e7dcd1"; // manzanas del mapa
const CALLE = K.papel;

const back = Easing.out(Easing.back(1.7));

/* ── Texto grande, una idea por pantalla ───────────────────────────── */
const Rotulo: React.FC<{
  t: string;
  f: number;
  a: number; // entra
  b: number; // sale
  color: string;
  y?: number;
  size?: number;
  italic?: boolean;
}> = ({ t, f, a, b, color, y = 300, size = 96, italic }) => {
  const op = lerp(f, [a, a + 8], [0, 1]) * lerp(f, [b - 6, b], [1, 0]);
  const ty = lerp(f, [a, a + 12], [26, 0]);
  if (op <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: S.left,
        top: y,
        width: S.right - S.left,
        textAlign: "center",
        fontFamily: FONT.serif,
        fontStyle: italic ? "italic" : "normal",
        fontSize: size,
        lineHeight: 1.08,
        letterSpacing: "-0.01em",
        color,
        opacity: op,
        transform: `translateY(${ty}px)`,
        textWrap: "balance",
      }}
    >
      {t}
    </div>
  );
};

/* ── Mapa propio en SVG ────────────────────────────────────────────── */
const XS = [180, 400, 620, 840];
const YS = [760, 960, 1160, 1360];
const P = { x: 180, y: 1360 }; // la persona
const A = { x: 840, y: 960 }; // tu café
const B = { x: 620, y: 1360 }; // otro café
const RUTA_A = `M ${P.x} ${P.y} L 180 1160 L 840 1160 L ${A.x} ${A.y}`;
const RUTA_B = `M ${P.x} ${P.y} L 180 1160 L 620 1160 L ${B.x} ${B.y}`;
const OTROS = [
  { x: 400, y: 760 },
  { x: 620, y: 760 },
  { x: 400, y: 1360 },
];

const Pin: React.FC<{ x: number; y: number; color: string; s: number; pulso?: number }> = ({
  x,
  y,
  color,
  s,
  pulso = 0,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {pulso > 0 && (
      <circle cx={0} cy={-58} r={34 + pulso * 70} fill="none" stroke={color} strokeWidth={4} opacity={1 - pulso} />
    )}
    <ellipse cx={0} cy={2} rx={18} ry={6} fill="rgba(43,21,20,0.18)" />
    <path d="M 0 0 C -10 -20 -34 -34 -34 -58 A 34 34 0 1 1 34 -58 C 34 -34 10 -20 0 0 Z" fill={color} />
    <circle cx={0} cy={-58} r={12} fill={K.papel} />
  </g>
);

const Persona: React.FC<{ s: number }> = ({ s }) => (
  <g transform={`translate(${P.x} ${P.y}) scale(${s})`}>
    <circle cx={0} cy={0} r={30} fill={K.papel} stroke={K.tinta} strokeWidth={4} />
    <circle cx={0} cy={-9} r={8} fill={K.tinta} />
    <path d="M -14 16 C -14 4 14 4 14 16 Z" fill={K.tinta} />
  </g>
);

const Mapa: React.FC<{
  aparece: number;
  rutaA: number;
  rutaB: number;
  opB?: number;
  pinA: number; // 0 apagado (gris), 1 encendido (vino)
  pinB: number;
  popA: number;
  pulsoA?: number;
}> = ({ aparece, rutaA, rutaB, opB = 1, pinA, pinB, popA, pulsoA = 0 }) => {
  const mezcla = (c0: string, c1: string, t: number) => (t > 0.5 ? c1 : c0);
  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0, opacity: aparece }}>
      <defs>
        <clipPath id="zona">
          <rect x={60} y={660} width={960} height={820} rx={36} />
        </clipPath>
      </defs>
      <g clipPath="url(#zona)">
        <rect x={60} y={660} width={960} height={820} fill={BLOQUE} />
        {/* parque */}
        <rect x={420} y={780} width={180} height={160} rx={14} fill="rgba(214,165,159,0.42)" />
        {/* calles */}
        {YS.map((y) => (
          <rect key={y} x={60} y={y - 14} width={960} height={28} fill={CALLE} />
        ))}
        {XS.map((x) => (
          <rect key={x} x={x - 14} y={660} width={28} height={820} fill={CALLE} />
        ))}
        {/* avenida en diagonal */}
        <path d="M 40 1500 L 1040 640" stroke={CALLE} strokeWidth={46} />
        {/* ruta hacia otro café */}
        <path
          d={RUTA_B}
          stroke={K.vino}
          strokeWidth={12}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={1 - rutaB}
          opacity={opB}
        />
        {/* ruta hacia tu café: el hilo vino */}
        <path
          d={RUTA_A}
          stroke={K.vino}
          strokeWidth={12}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={1 - rutaA}
        />
        {OTROS.map((o, i) => (
          <Pin key={i} x={o.x} y={o.y} color={GRIS.oscuro} s={0.62} />
        ))}
        <Pin x={B.x} y={B.y} color={mezcla(GRIS.oscuro, K.tinta, pinB)} s={0.62 + pinB * 0.38} />
        <Pin x={A.x} y={A.y} color={mezcla(GRIS.oscuro, K.vino, pinA)} s={(0.62 + pinA * 0.38) * popA} pulso={pulsoA} />
        <Persona s={1} />
      </g>
    </svg>
  );
};

/* ── Teléfono: el mismo objeto antes y después ─────────────────────── */
const TEL = { x: 290, y: 600, w: 500, h: 900 };

const Telefono: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div
    style={{
      position: "absolute",
      left: TEL.x,
      top: TEL.y,
      width: TEL.w,
      height: TEL.h,
      borderRadius: 72,
      background: K.tinta,
      padding: 16,
      boxShadow: "0 40px 80px -30px rgba(43,21,20,0.45)",
      ...style,
    }}
  >
    <div style={{ width: "100%", height: "100%", borderRadius: 58, overflow: "hidden", background: K.papel, position: "relative" }}>
      {children}
    </div>
  </div>
);

const Barra: React.FC<{ w: number; h?: number; c?: string; mt?: number }> = ({ w, h = 16, c = GRIS.medio, mt = 0 }) => (
  <div style={{ width: w, height: h, borderRadius: h, background: c, marginTop: mt }} />
);

/* Perfil genérico: gris, sin identidad. `foco` resalta una zona. */
const PerfilGenerico: React.FC<{ foco: "bio" | "fotos" | null; trazo: number }> = ({ foco, trazo }) => (
  <div style={{ padding: "64px 30px 0", background: "#f4f3f2", height: "100%" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
      <div style={{ width: 112, height: 112, borderRadius: "50%", background: GRIS.medio }} />
      <div style={{ display: "flex", gap: 22 }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <Barra w={46} h={18} c={GRIS.oscuro} />
            <Barra w={60} h={10} />
          </div>
        ))}
      </div>
    </div>
    <div style={{ position: "relative", marginTop: 26, padding: "8px 0" }}>
      <Barra w={170} h={20} c={GRIS.oscuro} />
      <Barra w={300} mt={14} />
      <Barra w={240} mt={10} />
      {foco === "bio" && <Marca w={440} h={120} trazo={trazo} />}
    </div>
    <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
      <div style={{ flex: 1, height: 46, borderRadius: 12, background: GRIS.claro }} />
      <div style={{ flex: 1, height: 46, borderRadius: 12, background: GRIS.claro }} />
    </div>
    <div style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 4, marginTop: 26, marginLeft: -30, marginRight: -30 }}>
      {Array.from({ length: 9 }, (_, i) => (
        <div key={i} style={{ aspectRatio: "4 / 5", background: i % 2 ? GRIS.medio : GRIS.claro }} />
      ))}
      {foco === "fotos" && <Marca w={468} h={590} trazo={trazo} x={0} />}
    </div>
  </div>
);

/* Un recuadro vino que se dibuja alrededor de la zona débil. */
const Marca: React.FC<{ w: number; h: number; trazo: number; x?: number }> = ({ w, h, trazo, x = -10 }) => (
  <svg width={w} height={h} style={{ position: "absolute", left: x, top: -4, overflow: "visible" }}>
    <rect
      x={2}
      y={2}
      width={w - 4}
      height={h - 4}
      rx={18}
      fill="none"
      stroke={K.vino}
      strokeWidth={5}
      pathLength={1}
      strokeDasharray="1"
      strokeDashoffset={1 - trazo}
    />
  </svg>
);

/* El mismo perfil, ahora con la identidad de AurorA. */
const PerfilAurora: React.FC = () => (
  <div style={{ padding: "64px 30px 0", background: "#2a1610", height: "100%", color: K.crema }}>
    <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
      <div style={{ width: 112, height: 112, borderRadius: "50%", overflow: "hidden", border: `3px solid ${K.rosa}` }}>
        <Img src={staticFile("leeme/aurora-1.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ fontFamily: FONT.serif, fontSize: 64, lineHeight: 1 }}>AurorA</div>
    </div>
    <div style={{ marginTop: 26, fontFamily: FONT.serif, fontStyle: "italic", fontSize: 32, color: K.rosa }}>Transcend your (ritual)</div>
    <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
      <div style={{ flex: 1, height: 46, borderRadius: 12, background: K.vino }} />
      <div style={{ flex: 1, height: 46, borderRadius: 12, border: `2px solid ${K.rosa}` }} />
    </div>
    <Img
      src={staticFile("leeme/aurora-perfil.jpg")}
      style={{ display: "block", width: "calc(100% + 60px)", marginLeft: -30, marginTop: 26 }}
    />
  </div>
);

/* ── 0–5 s · el buscador y el pin ──────────────────────────────────── */
const Gancho: React.FC = () => {
  const f = useCurrentFrame();
  const consulta = "café cerca de mí";
  const n = Math.round(lerp(f, [12, 62], [0, consulta.length], E.lin));
  const cursor = Math.floor(f / 8) % 2 === 0 || (f > 12 && f < 62);
  const barraOp = lerp(f, [84, 96], [1, 0], E.in);
  const barraY = lerp(f, [84, 96], [0, -60], E.in);
  const mapa = lerp(f, [90, 104], [0, 1], E.out);
  const pop = lerp(f, [100, 116], [0, 1], back);
  const ruta = lerp(f, [112, 150], [0, 0.42], E.move);
  return (
    <AbsoluteFill style={{ background: K.crema }}>
      <Rotulo t="Alguien está por elegir un café." f={f} a={0} b={92} color={K.vino} />
      {barraOp > 0 && (
        <div
          style={{
            position: "absolute",
            left: S.left + 10,
            top: 860,
            width: S.right - S.left - 20,
            height: 128,
            borderRadius: 64,
            background: K.papel,
            border: "2px solid rgba(74,26,28,0.18)",
            boxShadow: "0 24px 50px -28px rgba(43,21,20,0.35)",
            display: "flex",
            alignItems: "center",
            gap: 26,
            padding: "0 44px",
            opacity: barraOp * lerp(f, [0, 10], [0, 1]),
            transform: `translateY(${barraY}px)`,
          }}
        >
          <svg width={48} height={48} viewBox="0 0 24 24">
            <circle cx={10} cy={10} r={6.5} fill="none" stroke={K.vino} strokeWidth={2.4} />
            <path d="M 15 15 L 21 21" stroke={K.vino} strokeWidth={2.4} strokeLinecap="round" />
          </svg>
          <div style={{ fontFamily: FONT.sans, fontSize: 56, color: K.tinta, whiteSpace: "nowrap" }}>
            {consulta.slice(0, n)}
            <span style={{ display: "inline-block", width: 4, height: 60, marginLeft: 4, verticalAlign: "-10px", background: K.vino, opacity: cursor ? 1 : 0 }} />
          </div>
        </div>
      )}
      {mapa > 0 && <Mapa aparece={mapa} rutaA={ruta} rutaB={0} pinA={f >= 104 ? 1 : 0} pinB={0} popA={Math.max(pop, 0.001)} pulsoA={lerp(f, [116, 146], [0, 1], E.out)} />}
      <Rotulo t="Te encontró." f={f} a={98} b={152} color={K.vino} size={110} />
    </AbsoluteFill>
  );
};

/* ── 5–13 s · el perfil genérico, tres fallas ─────────────────────── */
const Antes: React.FC = () => {
  const f = useCurrentFrame(); // 0–240
  const entra = lerp(f, [0, 16], [0, 1], E.out);
  const olvida = lerp(f, [170, 210], [0, 1], E.move);
  const foco = f < 80 ? "bio" : f < 160 ? "fotos" : null;
  const trazo = f < 80 ? lerp(f, [14, 36], [0, 1], E.move) : lerp(f, [92, 114], [0, 1], E.move);
  return (
    <AbsoluteFill style={{ background: K.crema }}>
      <Telefono
        style={{
          opacity: entra * (1 - olvida * 0.82),
          transform: `translateY(${(1 - entra) * 80}px) scale(${1 - olvida * 0.06})`,
          filter: `blur(${olvida * 14}px) grayscale(1)`,
        }}
      >
        <PerfilGenerico foco={foco} trazo={trazo} />
      </Telefono>
      <Rotulo t="No sabe qué vendes." f={f} a={6} b={80} color={K.vino} />
      <Rotulo t="No se le antoja." f={f} a={86} b={160} color={K.vino} />
      <Rotulo t="No te recuerda." f={f} a={166} b={242} color={K.vino} />
    </AbsoluteFill>
  );
};

/* ── 13–16 s · la ruta se va a otro pin ───────────────────────────── */
const SeFue: React.FC = () => {
  const f = useCurrentFrame(); // 0–90
  const ap = lerp(f, [0, 12], [0, 1], E.out);
  const b = lerp(f, [10, 58], [0.42, 1], E.move);
  const apagaA = lerp(f, [30, 40], [1, 0], E.lin);
  return (
    <AbsoluteFill style={{ background: K.crema }}>
      <Mapa aparece={ap} rutaA={0} rutaB={b} pinA={apagaA} pinB={f > 56 ? 1 : 0} popA={1} />
      <Rotulo t="Se fue con otro." f={f} a={8} b={92} color={K.vino} size={110} />
    </AbsoluteFill>
  );
};

/* ── 16–18 s · el sobre se abre y se corrige el texto ─────────────── */
const Giro: React.FC = () => {
  const f = useCurrentFrame(); // 0–60
  const X0 = 210;
  const SW = 660;
  const Y0 = 1060;
  const SH = 420;
  const abre = lerp(f, [2, 14], [0, 180], E.move);
  const sube = lerp(f, [10, 24], [0, 1], E.out);
  const tacha = lerp(f, [26, 38], [0, 1], E.move);
  const escribe = lerp(f, [38, 52], [0, 1], E.move);
  const cursorX = 300 + (1 - tacha) * 420 + (escribe > 0 ? escribe * 260 : 0);
  const cursorY = escribe > 0 ? 150 : 70;
  const tarjetaTop = Y0 + 30 - sube * 330;
  return (
    <AbsoluteFill style={{ background: K.vino }}>
      <Rotulo t="Ahora, léelo otra vez." f={f} a={0} b={64} color={K.crema} />
      {/* interior */}
      <div style={{ position: "absolute", left: X0, top: Y0, width: SW, height: SH, background: "#e2d6ce" }} />
      {abre > 90 && <Solapa abre={abre} x={X0} y={Y0} w={SW} h={SH} />}
      {/* tarjeta */}
      <div style={{ position: "absolute", left: X0 + 40, top: tarjetaTop, width: SW - 80, height: 300, background: K.papel, borderRadius: 6 }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 46, textAlign: "center", fontFamily: FONT.serif, fontSize: 60, color: K.tinta }}>
          <span style={{ position: "relative", opacity: 1 - escribe * 0.45 }}>
            otro negocio más
            <span style={{ position: "absolute", left: -6, right: -6, top: "54%", height: 6, background: K.vino, transformOrigin: "0 50%", transform: `scaleX(${tacha})` }} />
          </span>
        </div>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 140,
            textAlign: "center",
            fontFamily: FONT.serif,
            fontStyle: "italic",
            fontSize: 96,
            color: K.vino,
            clipPath: `inset(0 ${(1 - escribe) * 100}% 0 0)`,
          }}
        >
          tu marca
        </div>
        {/* cursor */}
        {f >= 24 && (
          <svg width={44} height={56} viewBox="0 0 22 28" style={{ position: "absolute", left: cursorX, top: cursorY }}>
            <path d="M 1 1 L 1 22 L 7 17 L 11 26 L 15 24 L 11 15 L 19 15 Z" fill={K.tinta} stroke={K.papel} strokeWidth={1.6} strokeLinejoin="round" />
          </svg>
        )}
      </div>
      {/* bolsillo */}
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <path d={`M ${X0} ${Y0 + SH * 0.3} L ${X0 + SW / 2} ${Y0 + SH * 0.62} L ${X0 + SW} ${Y0 + SH * 0.3} L ${X0 + SW} ${Y0 + SH} L ${X0} ${Y0 + SH} Z`} fill={K.crema} />
        <path d={`M ${X0} ${Y0 + SH} L ${X0 + SW / 2} ${Y0 + SH * 0.62} L ${X0 + SW} ${Y0 + SH}`} stroke={K.lineaV} strokeWidth={2} fill="none" />
      </svg>
      {abre <= 90 && <Solapa abre={abre} x={X0} y={Y0} w={SW} h={SH} />}
    </AbsoluteFill>
  );
};

const Solapa: React.FC<{ abre: number; x: number; y: number; w: number; h: number }> = ({ abre, x, y, w, h }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h * 0.62, transformOrigin: "50% 0", transform: `perspective(1400px) rotateX(${abre}deg)` }}>
    <svg width={w} height={h * 0.62} style={{ overflow: "visible" }}>
      <path d={`M 0 0 L ${w / 2} ${h * 0.6} L ${w} 0 Z`} fill="#e2d6ce" stroke={K.lineaV} strokeWidth={2} />
    </svg>
  </div>
);

/* ── 18–26 s · el después: cortes rápidos con franjas ──────────────── */
type Corte = { at: number; tipo: "perfil" | "foto" | "falta"; src?: string; zoom?: boolean };
const CORTES: Corte[] = [
  { at: 0, tipo: "perfil" },
  { at: 24, tipo: "foto", src: "leeme/aurora-1.jpg" },
  { at: 48, tipo: "falta" }, // empaque: no hay foto todavía
  { at: 72, tipo: "foto", src: "leeme/aurora-9.jpg" },
  { at: 96, tipo: "foto", src: "leeme/aurora-4.jpg" },
  { at: 120, tipo: "perfil", zoom: true },
  { at: 144, tipo: "foto", src: "leeme/aurora-6.jpg" },
  { at: 168, tipo: "foto", src: "leeme/aurora-3.jpg" },
  { at: 192, tipo: "foto", src: "leeme/aurora-5.jpg" },
  { at: 216, tipo: "foto", src: "leeme/aurora-2.jpg" },
];
const PALABRAS = ["Branding", "Marketing", "Social media", "Contenido"];
const FRANJAS = [K.vino, K.rosa, K.crema, K.vino, K.profundo];

const Despues: React.FC = () => {
  const f = useCurrentFrame(); // 0–240
  let idx = 0;
  CORTES.forEach((c, i) => {
    if (f >= c.at) idx = i;
  });
  const c = CORTES[idx];
  const local = f - c.at;
  const empuje = 1.04 - lerp(local, [0, 24], [0, 0.04], E.out); // leve acercamiento en cada corte
  return (
    <AbsoluteFill style={{ background: K.profundo }}>
      <AbsoluteFill style={{ transform: `scale(${empuje})`, transformOrigin: "540px 1050px" }}>
        {c.tipo === "perfil" && (
          <Telefono style={c.zoom ? { transform: "scale(1.28)", transformOrigin: "50% 78%" } : undefined}>
            <PerfilAurora />
          </Telefono>
        )}
        {c.tipo === "foto" && c.src && (
          <Img
            src={staticFile(c.src)}
            style={{ position: "absolute", left: 230, top: 640, width: 620, height: 760, objectFit: "cover", borderRadius: 6, boxShadow: "0 40px 80px -30px rgba(0,0,0,0.6)" }}
          />
        )}
        {c.tipo === "falta" && (
          <div
            style={{
              position: "absolute",
              left: 230,
              top: 640,
              width: 620,
              height: 760,
              border: `4px dashed ${K.rosa}`,
              borderRadius: 6,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              fontFamily: FONT.sans,
              fontSize: 40,
              lineHeight: 1.3,
              color: K.rosa,
              padding: 40,
            }}
          >
            FALTA FOTO
            <br />
            Empaque de AurorA
          </div>
        )}
      </AbsoluteFill>

      {/* palabra de servicio, en orden */}
      {PALABRAS.map((p, i) => (
        <Rotulo key={p} t={p} f={f} a={i * 60} b={i * 60 + 60} color={K.crema} size={124} italic y={330} />
      ))}

      {/* aviso: AurorA no es cliente */}
      <div style={{ position: "absolute", left: S.left, top: 1430, width: S.right - S.left, textAlign: "center", fontFamily: FONT.sans, fontSize: 30, letterSpacing: "0.04em", color: K.suaveC }}>
        AurorA es un concepto del estudio, no un cliente.
      </div>

      {/* franjas de la paleta entre cortes */}
      {CORTES.slice(1).map((cc) => (
        <Franjas key={cc.at} f={f} at={cc.at} />
      ))}
      {/* entrada desde el sobre */}
      <Franjas f={f} at={0} soloSalida />
    </AbsoluteFill>
  );
};

const Franjas: React.FC<{ f: number; at: number; soloSalida?: boolean }> = ({ f, at, soloSalida }) => {
  const t = f - at;
  if (t < -6 || t > 8) return null;
  const n = FRANJAS.length;
  return (
    <>
      {FRANJAS.map((col, i) => {
        const d = i * 1.2;
        // sube desde abajo hasta cubrir (antes del corte) y sigue hacia arriba (después)
        const y = lerp(t, [-6 + d, 6 + d], soloSalida ? [0, -100] : [100, -100], E.move);
        if (soloSalida && t < 0) return null;
        return (
          <div
            key={i}
            style={{ position: "absolute", left: `${(i * 100) / n}%`, width: `${100 / n + 0.2}%`, top: 0, height: "100%", background: col, transform: `translateY(${y}%)` }}
          />
        );
      })}
    </>
  );
};

/* ── 26–30 s · la ruta regresa a tu pin y cierre ──────────────────── */
const Cierre: React.FC = () => {
  const f = useCurrentFrame(); // 0–120
  const ap = lerp(f, [0, 10], [0, 1], E.out);
  const opB = lerp(f, [4, 16], [1, 0], E.lin);
  const a = lerp(f, [10, 40], [0, 1], E.move);
  const pinA = f >= 40 ? 1 : 0;
  const pop = f >= 40 ? lerp(f, [40, 52], [0.7, 1], back) : 1;
  const fondo = lerp(f, [56, 68], [0, 1], E.move);
  const logo = lerp(f, [62, 78], [0, 1], E.out);
  return (
    <AbsoluteFill style={{ background: K.crema }}>
      <Mapa aparece={ap} rutaA={a} rutaB={1} opB={opB} pinA={pinA} pinB={0} popA={pop} pulsoA={lerp(f, [40, 66], [0, 1], E.out)} />
      <AbsoluteFill style={{ background: K.vino, clipPath: `circle(${fondo * 1500}px at 840px 900px)` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, display: "flex", justifyContent: "center", opacity: logo, transform: `translateY(${(1 - logo) * 30}px)` }}>
        <Logo size={150} color={K.crema} />
      </div>
      <Rotulo t="Comenta LÉEME y revisamos tu perfil." f={f} a={8} b={200} color={fondo > 0.5 ? K.crema : K.vino} size={84} />
    </AbsoluteFill>
  );
};

/* ── Composición ───────────────────────────────────────────────────── */
function useFonts() {
  const [handle] = useState(() => delayRender("Cargando tipografías"));
  useEffect(() => {
    const faces = ['400 40px "Bodoni Moda"', 'italic 400 40px "Bodoni Moda"', '500 40px "Bodoni Moda"', '400 40px "Jost"', '500 40px "Jost"'];
    Promise.all(faces.map((x) => document.fonts.load(x, "LÉAMEáéíóú")))
      .then(() => continueRender(handle))
      .catch(() => continueRender(handle));
  }, [handle]);
}

const ESCENAS: [React.FC, number, number][] = [
  [Gancho, 0, 150],
  [Antes, 150, 240],
  [SeFue, 390, 90],
  [Giro, 480, 60],
  [Despues, 540, 240],
  [Cierre, 780, 120],
];

export const Leeme: React.FC<{ guias: boolean }> = ({ guias }) => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: K.crema }}>
      {ESCENAS.map(([Comp, from, dur], i) => (
        <Sequence key={i} from={from} durationInFrames={dur}>
          <Comp />
        </Sequence>
      ))}
      {MUSICA && (
        <Audio
          src={staticFile(MUSICA)}
          volume={(x) => 0.9 * interpolate(x, [DUR_LEEME - 24, DUR_LEEME], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
        />
      )}
      {guias && (
        <div style={{ position: "absolute", left: S.left, top: S.top, width: S.right - S.left, height: S.bottom - S.top, border: "3px dashed rgba(0,200,200,.8)", zIndex: 99 }} />
      )}
    </AbsoluteFill>
  );
};
