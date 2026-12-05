import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Blur, useF } from "./blur";
import { Destello, Etiqueta, Logo, Matasellos, SelloLacre } from "./piezas";
import { BASE, E, FONT, K, lerp, S, SERVICIO } from "./tema";

/* ── 12–21 s · "contamos." fija y una rueda 3D con los servicios ───────
   Textos tomados de src/content/site.ts de la landing. */
const SERV = ["Branding", "Marketing", "Social media", "Content creation", "Dirección creativa"];
const DETALLE = ["Logotipo · Paleta · Tipografía", "Estrategia de comunicación", "Diseño de publicaciones", "Fotografía de producto", "Visión integral de marca"];

const CY = 720;
const R = 210;
const PASO = 36;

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
              color: K.vino,
              opacity: (0.26 + 0.74 * w) * Math.cos(rad) ** 0.6,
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

/* ── detalles: lo que incluye cada servicio, con piezas de la marca ── */
const Paleta: React.FC<{ d: number }> = ({ d }) => {
  const cols = [
    { c: K.vino, n: "Vino" },
    { c: K.rosa, n: "Rosa" },
    { c: K.papel, n: "Crema" },
    { c: K.tinta, n: "Tinta" },
  ];
  return (
    <div style={{ position: "absolute", left: 150, top: 1100, display: "flex", gap: 40 }}>
      {cols.map((c, i) => {
        const p = lerp(d, [6 + i * 3, 16 + i * 3], [0, 1], E.out);
        return (
          <div key={c.n} style={{ width: 150, display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
            <div style={{ width: 150, height: 150, borderRadius: "50%", background: c.c, border: `2px solid ${K.lineaV}`, transform: `scale(${p})` }} />
            <div style={{ fontFamily: FONT.sans, fontWeight: 500, fontSize: 26, letterSpacing: "0.14em", textTransform: "uppercase", color: K.suaveV, opacity: p }}>{c.n}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 0, width: 720, top: 250, display: "flex", justifyContent: "space-between", alignItems: "baseline", color: K.vino, opacity: lerp(d, [20, 28], [0, 1]) }}>
        <span style={{ fontFamily: FONT.serif, fontSize: 56 }}>Bodoni</span>
        <span style={{ fontFamily: FONT.script, fontSize: 64 }}>Pinyon</span>
        <span style={{ fontFamily: FONT.sans, fontSize: 30, letterSpacing: "0.3em", textTransform: "uppercase" }}>Jost</span>
      </div>
    </div>
  );
};

const Estrategia: React.FC<{ d: number }> = ({ d }) => {
  const nodos = ["Qué decir", "A quién", "Por dónde"];
  const xs = [215, 510, 805];
  const linea = lerp(d, [6, 30], [0, 1], E.move);
  return (
    <>
      <div style={{ position: "absolute", left: 215, top: 1169, width: 590 * linea, height: 2, background: K.vino }} />
      {nodos.map((n, i) => {
        const p = lerp(d, [6 + i * 11, 14 + i * 11], [0, 1], E.out);
        return (
          <React.Fragment key={n}>
            <div style={{ position: "absolute", left: xs[i] - 16, top: 1154, width: 32, height: 32, borderRadius: "50%", border: `3px solid ${K.vino}`, background: p > 0.5 ? K.vino : K.crema, transform: `scale(${0.4 + 0.6 * p})` }} />
            <div style={{ position: "absolute", left: xs[i] - 150, width: 300, top: 1216, textAlign: "center", fontFamily: FONT.serif, fontStyle: i === 1 ? "italic" : "normal", fontSize: 46, color: K.vino, opacity: p, transform: `translateY(${(1 - p) * 20}px)`, whiteSpace: "nowrap" }}>{n}</div>
          </React.Fragment>
        );
      })}
      <div style={{ position: "absolute", left: 0, width: 1020, top: 1330, textAlign: "center", fontFamily: FONT.serif, fontStyle: "italic", fontSize: 40, color: K.suaveV, opacity: lerp(d, [30, 38], [0, 1]) }}>
        para que cada pieza tenga un propósito.
      </div>
    </>
  );
};

/* cuadrícula de feed hecha con piezas de la identidad */
const Feed: React.FC<{ d: number }> = ({ d }) => {
  const T = 120;
  const tiles: React.ReactNode[] = [
    <div style={{ background: K.vino, width: "100%", height: "100%", display: "grid", placeItems: "center" }}><Destello size={44} color={K.rosa} /></div>,
    <div style={{ background: K.papel, width: "100%", height: "100%", display: "grid", placeItems: "center", fontFamily: FONT.serif, fontSize: 58, color: K.vino }}>Aa</div>,
    <div style={{ background: K.rosa, width: "100%", height: "100%" }} />,
    <div style={{ background: K.papel, width: "100%", height: "100%", display: "grid", placeItems: "center", fontFamily: FONT.script, fontSize: 40, color: K.vino, lineHeight: 0.9, textAlign: "center" }}>your<br />story</div>,
    <div style={{ background: K.profundo, width: "100%", height: "100%", display: "grid", placeItems: "center" }}><SelloLacre size={74} /></div>,
    <div style={{ background: K.papel, width: "100%", height: "100%", display: "grid", placeItems: "center" }}><Logo size={30} color={K.vino} /></div>,
    <div style={{ background: K.vino, width: "100%", height: "100%", display: "grid", placeItems: "center", fontFamily: FONT.serif, fontStyle: "italic", fontSize: 30, color: K.crema, textAlign: "center", lineHeight: 1.05 }}>Think<br />LÉAME</div>,
    <div style={{ background: K.fibra, width: "100%", height: "100%", display: "grid", placeItems: "center" }}><Matasellos id="feed" size={88} rotate={d * 3} /></div>,
    <div style={{ background: K.rosa, width: "100%", height: "100%", display: "grid", placeItems: "center" }}><Destello size={44} color={K.vino} /></div>,
  ];
  return (
    <div style={{ position: "absolute", left: 510 - (T * 3 + 18) / 2, top: 1080, display: "grid", gridTemplateColumns: `repeat(3, ${T}px)`, gap: 9 }}>
      {tiles.map((t, i) => {
        const p = lerp(d, [4 + i * 2, 12 + i * 2], [0, 1], E.out);
        return (
          <div key={i} style={{ width: T, height: T, opacity: p, transform: `scale(${0.6 + 0.4 * p})`, overflow: "hidden" }}>
            {t}
          </div>
        );
      })}
    </div>
  );
};

/* visor de cámara sobre la foto real de su campaña */
const Camara: React.FC<{ d: number }> = ({ d }) => {
  const enfoque = lerp(d, [8, 20], [0, 1], E.move);
  const flash = d >= 26 && d < 32 ? lerp(d, [26, 32], [0.85, 0], E.lin) : 0;
  const L = 40;
  const G = 18; // el visor queda por fuera de la foto, sin taparla
  const foto = { left: 510 - 160, top: 1068, w: 320, h: 400 }; // 4:5, igual que la foto: se ve completa
  const abre = lerp(d, [2, 12], [0, 1], E.out);
  const esquina = (x: number, y: number, sx: number, sy: number) => (
    <div
      key={`${x}${y}`}
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: L,
        height: L,
        borderLeft: sx > 0 ? `4px solid ${K.vino}` : undefined,
        borderRight: sx < 0 ? `4px solid ${K.vino}` : undefined,
        borderTop: sy > 0 ? `4px solid ${K.vino}` : undefined,
        borderBottom: sy < 0 ? `4px solid ${K.vino}` : undefined,
        transform: `translate(${sx * (1 - abre) * -30}px, ${sy * (1 - abre) * -30}px)`,
      }}
    />
  );
  const x0 = foto.left - G;
  const y0 = foto.top - G;
  const x1 = foto.left + foto.w + G - L;
  const y1 = foto.top + foto.h + G - L;
  return (
    <>
      <div style={{ position: "absolute", left: foto.left, top: foto.top, width: foto.w, height: foto.h, overflow: "hidden", background: K.profundo }}>
        <Img
          src={staticFile("propuestas/leame-telefono.jpg")}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", filter: `blur(${(1 - enfoque) * 6}px)` }}
        />
        <div style={{ position: "absolute", inset: 0, background: K.papel, opacity: flash }} />
      </div>
      {esquina(x0, y0, 1, 1)}
      {esquina(x1, y0, -1, 1)}
      {esquina(x0, y1, 1, -1)}
      {esquina(x1, y1, -1, -1)}
      <div style={{ position: "absolute", left: foto.left + foto.w + G + 16, top: y0, display: "flex", alignItems: "center", gap: 10, fontFamily: FONT.sans, fontWeight: 500, fontSize: 24, letterSpacing: "0.14em", color: K.vino, opacity: abre }}>
        <span style={{ width: 14, height: 14, borderRadius: "50%", background: K.vino, opacity: Math.floor(d / 6) % 2 ? 0.3 : 1 }} />
        REC
      </div>
    </>
  );
};

const Vision: React.FC<{ d: number }> = ({ d }) => {
  const c = lerp(d, [4, 22], [0, 1], E.move);
  return (
    <>
      <svg width={1080} height={440} style={{ position: "absolute", left: 0, top: 1040 }}>
        {[110, 160, 205].map((r, i) => (
          <circle key={r} cx={510} cy={215} r={r * (2.2 - 1.2 * c)} fill="none" stroke={K.vino} strokeOpacity={i === 0 ? 0.6 : 0.25} strokeWidth={2} opacity={c} />
        ))}
        <path d={`M ${510 - 230 * c} 215 H ${510 + 230 * c} M 510 ${215 - 215 * c} V ${215 + 215 * c}`} stroke={K.vino} strokeOpacity={0.2} strokeWidth={2} />
      </svg>
      <div style={{ position: "absolute", left: 510 - 85, top: 1255 - 85, transform: `scale(${lerp(d, [14, 26], [0, 1], E.out)})` }}>
        <Matasellos id="vision" size={170} rotate={d * 2} />
      </div>
    </>
  );
};

const DETALLES = [Paleta, Estrategia, Feed, Camara, Vision];

const Escena: React.FC = () => {
  const k = useF();
  const a = activo(k);
  const entra = lerp(k, [0, 12], [0, 1], E.out);
  return (
    <AbsoluteFill style={{ background: K.crema }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {[300, 420].map((r, i) => (
          <circle key={r} cx={720} cy={CY} r={r} fill="none" stroke={K.lineaV} strokeWidth={2} strokeDasharray={i ? "3 14" : undefined} transform={`rotate(${k * (i ? 0.3 : -0.2)} 720 ${CY})`} />
        ))}
      </svg>

      <Etiqueta color={K.suaveV} style={{ position: "absolute", left: S.left, top: 290, opacity: entra }}>
        Servicios
      </Etiqueta>
      <div style={{ position: "absolute", right: 1080 - S.right, top: 288, fontFamily: FONT.sans, fontWeight: 500, fontSize: 28, letterSpacing: "0.14em", color: K.vino, opacity: entra, fontVariantNumeric: "tabular-nums" }}>
        0{a + 1} / 05
      </div>
      <div style={{ position: "absolute", left: S.left, top: 345, width: 860, height: 2, background: K.lineaV }} />
      <div style={{ position: "absolute", left: S.left, top: 345, width: 860 * lerp(k, [0, 270], [0, 1], E.lin), height: 2, background: K.vino }} />

      <div
        style={{
          position: "absolute",
          left: S.left,
          top: CY + 23 - BASE * 100,
          fontFamily: FONT.serif,
          fontStyle: "italic",
          fontSize: 100,
          lineHeight: 1,
          color: K.vino,
          opacity: entra,
          filter: entra < 1 ? `blur(${(1 - entra) * 12}px)` : undefined,
          transform: `scale(${1.2 - 0.2 * entra})`,
          transformOrigin: "0 50%",
        }}
      >
        contamos.
      </div>
      <Destello size={26} color={K.vino} style={{ position: "absolute", left: 523, top: CY - 13, transform: `scale(${entra}) rotate(${k * 2}deg)` }} />

      <Rueda />

      {DETALLES.map((D, i) => {
        const d = k - i * SERVICIO;
        if (d < -6 || (i < 4 && d >= SERVICIO)) return null;
        const vis = lerp(d, [-2, 6], [0, 1], E.out) * (i < 4 ? lerp(d, [SERVICIO - 8, SERVICIO], [1, 0], E.in) : 1);
        return (
          <AbsoluteFill key={i} style={{ opacity: vis, transform: `translateY(${(1 - vis) * 30}px)` }}>
            <Etiqueta color={K.suaveV} style={{ position: "absolute", left: 0, width: 1020, textAlign: "center", top: 990 }}>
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
  const gira = k < 18 || [1, 2, 3, 4].some((i) => Math.abs(k - i * SERVICIO) <= 7);
  return (
    <Blur on={gira} samples={8} shutter={0.7}>
      <Escena />
    </Blur>
  );
};
