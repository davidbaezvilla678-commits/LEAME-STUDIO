import React from "react";
import { AbsoluteFill, spring, useCurrentFrame } from "remotion";
import { Bg, Eyebrow, Grain, Logo, Rise, Seal, Star, WriteOn } from "../elements";
import { accel, beat, C, F, FPS, H, inOut, ip, W } from "../theme";

/* Encabezado de cada servicio: número + nombre (puede ir en dos líneas). */
const Titulo: React.FC<{ k: number; n: string; lines: string[]; color: string; accent: string; size?: number }> = ({ k, n, lines, color, accent, size = 150 }) => (
  <div style={{ position: "absolute", left: 80, top: 270, width: 860 }}>
    <Eyebrow color={accent} size={32} style={{ opacity: ip(k, [0, 8], [0, 1]) }}>
      {n} · Servicio
    </Eyebrow>
    <div style={{ marginTop: 14 }}>
      {lines.map((l, i) => (
        <Rise key={l} p={ip(k, [2 + i * 3, 15 + i * 3], [0, 1], (t) => t)}>
          <div style={{ fontFamily: F.display, fontSize: size, lineHeight: 1.02, color, whiteSpace: "nowrap" }}>{l}</div>
        </Rise>
      ))}
    </div>
  </div>
);

/* Lista de lo que incluye: cada elemento se enciende en su golpe. */
const Incluye: React.FC<{ k: number; items: string[]; at: number[]; top: number; color: string; on: string; off: string }> = ({ k, items, at, top, color, on, off }) => (
  <div style={{ position: "absolute", left: 80, top, width: 860, display: "flex", flexWrap: "wrap", gap: 14 }}>
    {items.map((it, i) => {
      const p = ip(k, [at[i], at[i] + 6], [0, 1]);
      return (
        <div
          key={it}
          style={{
            fontFamily: F.sans,
            fontSize: 34,
            fontWeight: 500,
            padding: "12px 26px",
            borderRadius: 999,
            border: `2px solid ${on}`,
            background: p > 0.5 ? on : off,
            color: p > 0.5 ? color : on,
            opacity: 0.35 + 0.65 * p,
            transform: `translateY(${(1 - p) * 16}px)`,
          }}
        >
          {it}
        </div>
      );
    })}
  </div>
);

/* ── 4a · Branding ─────────────────────────────────────────────────── */
export const Branding: React.FC = () => {
  const f = useCurrentFrame();
  const k = f - 18; // 0 = segundo 9
  const sweep = ip(k, [64, 78], [-700, 1800], inOut);
  const swatches = [C.vino, C.profundo, C.rosa, C.papel];
  const grid = ip(k, [beat(3), beat(3) + 14], [0, 1]);
  return (
    <AbsoluteFill>
      <Bg color={C.crema} glow="rgba(214,165,159,0.25)" />
      {/* lineamientos: retícula que se dibuja */}
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={`v${i}`} x1={80 + i * 215} x2={80 + i * 215} y1={560} y2={560 + 820 * grid} stroke={C.rosa} strokeWidth={2} strokeDasharray="6 10" />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <line key={`h${i}`} y1={600 + i * 250} y2={600 + i * 250} x1={80} x2={80 + 860 * grid} stroke={C.rosa} strokeWidth={2} strokeDasharray="6 10" />
        ))}
      </svg>
      <Titulo k={k} n="01" lines={["Branding"]} color={C.vino} accent="rgba(74,26,28,.75)" />
      {/* logotipo que se construye */}
      <div style={{ position: "absolute", top: 600, left: 80, width: 860, display: "flex", justifyContent: "center" }}>
        <div style={{ position: "relative" }}>
          <svg width={620} height={260} style={{ position: "absolute", left: "50%", top: -10, transform: "translateX(-50%)" }}>
            <circle cx={310} cy={120} r={ip(k, [2, 14], [0, 118])} fill="none" stroke={C.rosa} strokeWidth={2} />
            <line x1={20} x2={20 + 580 * ip(k, [4, 14], [0, 1])} y1={170} y2={170} stroke={C.rosa} strokeWidth={2} />
          </svg>
          <Logo size={150} t={ip(k, [4, 24], [0, 1], (t) => t)} />
        </div>
      </div>
      {/* paleta de color */}
      <div style={{ position: "absolute", top: 930, left: 80, width: 860, display: "flex", gap: 30, justifyContent: "center" }}>
        {swatches.map((c, i) => {
          const s = spring({ frame: k - beat(1) - i * 3, fps: FPS, config: { damping: 11, mass: 0.7 } });
          return (
            <div
              key={c}
              style={{
                width: 150,
                height: 150,
                borderRadius: "50%",
                background: c,
                border: c === C.papel ? `2px solid ${C.rosa}` : undefined,
                transform: `translateY(${(1 - s) * -420}px) scale(${0.6 + 0.4 * s})`,
                opacity: Math.min(1, s * 2),
                boxShadow: "0 18px 30px -18px rgba(53,16,15,.6)",
              }}
            />
          );
        })}
      </div>
      {/* tipografía */}
      <div style={{ position: "absolute", top: 1130, left: 80, width: 860, display: "flex", justifyContent: "space-around", color: C.vino }}>
        {[
          { ff: F.display, name: "Bodoni" },
          { ff: F.sans, name: "Jost" },
          { ff: F.script, name: "Pinyon" },
        ].map((t, i) => {
          const p = ip(k, [beat(2) + i * 3, beat(2) + i * 3 + 9], [0, 1]);
          return (
            <div key={t.name} style={{ textAlign: "center", opacity: p, transform: `translateY(${(1 - p) * 40}px)` }}>
              <div style={{ fontFamily: t.ff, fontSize: 120, lineHeight: 1 }}>Aa</div>
              <div style={{ fontFamily: F.sans, fontSize: 30, letterSpacing: "0.18em", textTransform: "uppercase", marginTop: 8, color: "rgba(74,26,28,.75)" }}>{t.name}</div>
            </div>
          );
        })}
      </div>
      <Incluye k={k} items={["Logotipo", "Paleta de color", "Tipografía", "Lineamientos"]} at={[4, beat(1), beat(2), beat(3)]} top={1340} color={C.crema} on={C.vino} off="transparent" />
      <Grain />
      {/* salida: barrido diagonal rosa */}
      <AbsoluteFill style={{ background: C.rosa, clipPath: `polygon(0 0, ${sweep}px 0, ${sweep - 600}px ${H}px, 0 ${H}px)` }} />
    </AbsoluteFill>
  );
};

/* ── 4b · Marketing ────────────────────────────────────────────────── */
export const Marketing: React.FC = () => {
  const k = useCurrentFrame();
  const rows = ["Qué decir", "A quién", "Por dónde"];
  return (
    <AbsoluteFill>
      <Bg color={C.rosa} glow="rgba(255,255,255,0.18)" />
      {/* palabra gigante que corre de fondo */}
      <div
        style={{
          position: "absolute",
          top: 1480,
          left: 0,
          whiteSpace: "nowrap",
          fontFamily: F.display,
          fontStyle: "italic",
          fontSize: 300,
          color: "transparent",
          WebkitTextStroke: "2px rgba(74,26,28,.22)",
          transform: `translateX(${-200 - k * 9}px)`,
        }}
      >
        Estrategia · Estrategia · Estrategia
      </div>
      <Titulo k={k} n="02" lines={["Marketing"]} color={C.vino} accent="rgba(74,26,28,.8)" />
      <WriteOn p={ip(k, [6, 22], [0, 1], (t) => t)} style={{ position: "absolute", left: 80, top: 500, fontFamily: F.display, fontStyle: "italic", fontSize: 66, color: C.vino }}>
        Estrategia de comunicación
      </WriteOn>
      {/* línea que une los tres pasos */}
      <div style={{ position: "absolute", left: 129, top: 720, width: 3, height: ip(k, [beat(1), beat(3)], [0, 400], (t) => t), background: C.vino }} />
      {rows.map((r, i) => {
        const at = beat(1 + i);
        const p = ip(k, [at, at + 9], [0, 1]);
        return (
          <div key={r} style={{ position: "absolute", left: 80, top: 680 + i * 200, display: "flex", alignItems: "center", gap: 40, opacity: p, transform: `translateX(${(1 - p) * 240}px)` }}>
            <div style={{ width: 100, height: 100, borderRadius: "50%", background: C.vino, color: C.rosa, display: "grid", placeItems: "center", fontFamily: F.sans, fontSize: 38, fontWeight: 500 }}>
              {i + 1}
            </div>
            <div style={{ fontFamily: F.display, fontSize: 100, color: C.vino, lineHeight: 1 }}>{r}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 80, top: 1300, fontFamily: F.sans, fontSize: 44, color: C.vino, letterSpacing: "0.02em" }}>
        <Rise p={ip(k, [beat(4) - 4, beat(4) + 6], [0, 1], (t) => t)}>Cada pieza, con un propósito.</Rise>
      </div>
      <Grain opacity={0.06} />
    </AbsoluteFill>
  );
};

/* ── 4c · Social media (entra por las letras de LÉAME) ──────────────── */
const Tile: React.FC<{ i: number }> = ({ i }) => {
  const base: React.CSSProperties = { width: "100%", height: "100%", display: "grid", placeItems: "center", overflow: "hidden" };
  switch (i) {
    case 0:
      return <div style={{ ...base, background: C.vino }}><Star size={90} /></div>;
    case 1:
      return <div style={{ ...base, background: C.papel, fontFamily: F.display, fontSize: 110, color: C.vino }}>Aa</div>;
    case 2:
      return <div style={{ ...base, background: C.rosa }}><Seal size={120} /></div>;
    case 3:
      return (
        <div style={{ ...base, background: C.crema, fontFamily: F.script, fontSize: 62, color: C.vino, textAlign: "center", lineHeight: 1 }}>
          your
          <br />
          story
        </div>
      );
    case 4:
      return <div style={{ ...base, background: C.vino }}><Logo size={62} color={C.crema} /></div>;
    case 5:
      return (
        <div style={{ ...base, background: C.papel }}>
          <div style={{ width: "62%", height: "62%", borderRadius: "50%", border: `3px solid ${C.rosa}`, display: "grid", placeItems: "center" }}>
            <div style={{ width: "45%", height: "45%", borderRadius: "50%", background: C.vino }} />
          </div>
        </div>
      );
    case 6:
      return <div style={{ ...base, background: `repeating-linear-gradient(135deg, ${C.rosa} 0 18px, ${C.crema} 18px 36px)` }} />;
    case 7:
      return <div style={{ ...base, background: C.profundo, border: `2px solid ${C.rosa}`, fontFamily: F.display, fontStyle: "italic", fontSize: 64, color: C.rosa, textAlign: "center", lineHeight: 1.05 }}>Think<br />LÉAME</div>;
    default:
      return <div style={{ ...base, background: C.crema }}><Star size={70} color={C.vino} /></div>;
  }
};

export const Social: React.FC = () => {
  const f = useCurrentFrame();
  const k = f - 14; // 0 = segundo 14.2
  const reveal = f < 20;
  const s = ip(f, [0, 18], [1, 7], accel);
  const r = ip(f, [6, 19], [0, 1300], accel);
  const days = ["L", "M", "M", "J", "V", "S", "D"];
  const T = 240;
  return (
    <AbsoluteFill style={{ clipPath: reveal ? "url(#leame-letras)" : undefined }}>
      {reveal && (
        <svg width={W} height={H} style={{ position: "absolute" }}>
          <defs>
            <clipPath id="leame-letras" clipPathUnits="userSpaceOnUse">
              <text
                x={540}
                y={1050}
                textAnchor="middle"
                transform={`translate(540 960) scale(${s}) translate(-540 -960)`}
                style={{ fontFamily: F.display, fontSize: 280, fontWeight: 500 }}
              >
                LÉAME
              </text>
              <circle cx={540} cy={960} r={r} />
            </clipPath>
          </defs>
        </svg>
      )}
      <Bg color={C.profundo} glow="rgba(214,165,159,0.12)" />
      <Titulo k={k} n="03" lines={["Social media"]} color={C.crema} accent={C.rosa} size={124} />
      {/* planeación: semana con publicaciones agendadas */}
      <Eyebrow color={C.rosa} size={30} style={{ position: "absolute", left: 80, top: 470, opacity: ip(k, [4, 12], [0, 1]) }}>
        Planeación
      </Eyebrow>
      <div style={{ position: "absolute", left: 80, top: 520, display: "flex", gap: 14 }}>
        {days.map((d, i) => {
          const dot = [0, 2, 4, 5].includes(i) ? ip(k, [6 + i * 3, 12 + i * 3], [0, 1]) : 0;
          return (
            <div key={i} style={{ width: 96, height: 96, borderRadius: "50%", border: `2px solid rgba(214,165,159,.6)`, display: "grid", placeItems: "center", position: "relative", background: dot > 0.5 ? C.rosa : "transparent", color: dot > 0.5 ? C.profundo : C.crema, fontFamily: F.sans, fontSize: 34, fontWeight: 500 }}>
              {d}
            </div>
          );
        })}
      </div>
      {/* feed que se arma */}
      <div style={{ position: "absolute", left: 80 + (744 - 744) / 2, top: 660, width: 3 * T + 24, display: "grid", gridTemplateColumns: `repeat(3, ${T}px)`, gap: 12, perspective: 1400, transform: `translateY(${Math.sin(k / 14) * 6}px)` }}>
        {Array.from({ length: 9 }, (_, i) => {
          const p = ip(k, [4 + i * 4.5, 14 + i * 4.5], [0, 1]);
          return (
            <div key={i} style={{ width: T, height: T, transform: `rotateY(${(1 - p) * 90}deg)`, opacity: p > 0 ? 1 : 0, borderRadius: 4, overflow: "hidden" }}>
              <Tile i={i} />
            </div>
          );
        })}
      </div>
      <Eyebrow color={C.crema} size={32} style={{ position: "absolute", left: 80, top: 1428, opacity: ip(k, [beat(3), beat(3) + 8], [0, 1]) }}>
        Diseño de publicaciones
      </Eyebrow>
      <Grain />
    </AbsoluteFill>
  );
};

/* ── 4d · Content creation (entra con tarjetas que caen) ────────────── */
export const Contenido: React.FC = () => {
  const f = useCurrentFrame();
  const k = f - 14; // 0 = segundo 16.8
  const strips = [0, 1, 2];
  const shutter = ip(k, [beat(1), beat(1) + 2, beat(1) + 7], [0, 1, 0], (t) => t);
  const typed = "Cada marca tiene una historia.";
  const n = Math.round(ip(k, [beat(3), beat(4) + 4], [0, typed.length], (t) => t));
  const content = ip(f, [12, 18], [0, 1]);
  return (
    <AbsoluteFill>
      {strips.map((i) => {
        const p = ip(f, [i * 3, i * 3 + 12], [0, 1], (t) => 1 - Math.pow(1 - t, 2));
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: i * 360 - 2,
              top: 0,
              width: 364,
              height: H,
              background: C.papel,
              transform: `translateY(${(p - 1) * H}px) rotate(${(1 - p) * (i - 1) * 6}deg)`,
              boxShadow: p < 1 ? "0 30px 60px rgba(0,0,0,.35)" : undefined,
            }}
          />
        );
      })}
      <AbsoluteFill style={{ opacity: content }}>
        <Titulo k={k} n="04" lines={["Content", "creation"]} color={C.vino} accent="rgba(74,26,28,.75)" />
        {/* visor de cámara con producto */}
        <div style={{ position: "absolute", left: 80, top: 700, width: 500, height: 470 }}>
          {[
            { left: 0, top: 0, b: "borderLeft", c: "borderTop" },
            { right: 0, top: 0, b: "borderRight", c: "borderTop" },
            { left: 0, bottom: 0, b: "borderLeft", c: "borderBottom" },
            { right: 0, bottom: 0, b: "borderRight", c: "borderBottom" },
          ].map((c, i) => (
            <div key={i} style={{ position: "absolute", width: 60, height: 60, ...(c as object), [c.b]: `4px solid ${C.vino}`, [c.c]: `4px solid ${C.vino}` } as React.CSSProperties} />
          ))}
          <div style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(-50%,-50%) translateY(${Math.sin(k / 8) * 8}px) rotate(${Math.sin(k / 12) * 3}deg)` }}>
            <div style={{ width: 80, height: 34, margin: "0 auto", background: C.rosa, borderRadius: "8px 8px 2px 2px" }} />
            <div style={{ width: 170, height: 230, background: `linear-gradient(90deg, ${C.profundo}, ${C.vino} 45%, #6b2a2c 60%, ${C.vino})`, borderRadius: 26, display: "grid", placeItems: "center" }}>
              <div style={{ width: 120, height: 120, background: C.papel, borderRadius: 8, display: "grid", placeItems: "center", fontFamily: F.display, fontStyle: "italic", fontSize: 72, color: C.vino }}>L</div>
            </div>
          </div>
          <div style={{ position: "absolute", inset: 0, background: "#fff", opacity: shutter }} />
          <div style={{ position: "absolute", right: 20, top: 18, width: 22, height: 22, borderRadius: "50%", background: "#c0392b", opacity: Math.floor(k / 8) % 2 ? 1 : 0.3 }} />
        </div>
        {/* piezas gráficas en abanico */}
        <div style={{ position: "absolute", left: 640, top: 760, width: 280, height: 380 }}>
          {[C.vino, C.rosa, C.crema].map((c, i) => {
            const p = ip(k, [beat(2) + i * 3, beat(2) + i * 3 + 9], [0, 1]);
            return (
              <div
                key={c}
                style={{
                  position: "absolute",
                  left: 30,
                  top: 20,
                  width: 210,
                  height: 280,
                  background: c,
                  border: `2px solid ${C.vino}`,
                  borderRadius: 4,
                  transformOrigin: "50% 100%",
                  transform: `rotate(${p * (i - 1) * 14}deg) translateY(${(1 - p) * 300}px)`,
                  opacity: p,
                  display: "grid",
                  placeItems: "center",
                  boxShadow: "0 20px 30px -20px rgba(53,16,15,.6)",
                }}
              >
                {i === 0 && <Star size={70} />}
                {i === 1 && <div style={{ fontFamily: F.display, fontSize: 80, color: C.vino }}>Aa</div>}
                {i === 2 && <div style={{ fontFamily: F.script, fontSize: 56, color: C.vino }}>story</div>}
              </div>
            );
          })}
        </div>
        {/* textos: se escriben con cursor */}
        <div style={{ position: "absolute", left: 80, top: 1220, fontFamily: F.display, fontStyle: "italic", fontSize: 58, color: C.vino, whiteSpace: "nowrap" }}>
          {typed.slice(0, n)}
          <span style={{ opacity: Math.floor(k / 6) % 2 ? 1 : 0, fontStyle: "normal", color: C.rosa }}>|</span>
        </div>
        <Incluye k={k} items={["Fotografía de producto", "Piezas gráficas", "Textos"]} at={[beat(1), beat(2), beat(3)]} top={1330} color={C.crema} on={C.vino} off="transparent" />
      </AbsoluteFill>
      <Grain opacity={0.05} />
    </AbsoluteFill>
  );
};

/* ── 4e · Dirección creativa (entra con destello y barrido) ─────────── */
const Ring: React.FC<{ id: string; size: number; r: number; text: string; rotate: number; fs: number; color: string }> = ({ id, size, r, text, rotate, fs, color }) => {
  const len = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} style={{ position: "absolute", left: -size / 2, top: -size / 2, overflow: "visible" }}>
      <defs>
        <path id={id} d={`M50 50 m-${r} 0 a${r} ${r} 0 1 1 ${2 * r} 0 a${r} ${r} 0 1 1 -${2 * r} 0`} />
      </defs>
      <g transform={`rotate(${rotate} 50 50)`}>
        <text fill={color} style={{ fontFamily: F.sans, fontSize: fs, fontWeight: 500, letterSpacing: 0.6 }}>
          <textPath href={`#${id}`} textLength={len} lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </g>
    </svg>
  );
};

export const Direccion: React.FC = () => {
  const f = useCurrentFrame();
  const k = f - 6; // 0 = segundo 19.4
  const flash = ip(f, [0, 3, 10], [0, 1, 0], (t) => t);
  const swipe = ip(f, [2, 14], [100, 0], inOut);
  const grow = ip(k, [62, 78], [1, 70], accel);
  const cream = ip(k, [72, 78], [0, 1], (t) => t);
  const ringIn = ip(k, [4, 18], [0, 1]);
  const orbit = [
    { el: <div style={{ width: 70, height: 70, borderRadius: "50%", background: C.rosa }} />, at: beat(1) },
    { el: <div style={{ fontFamily: F.display, fontSize: 64, color: C.crema }}>Aa</div>, at: beat(1) + 4 },
    { el: <Seal size={84} />, at: beat(2) },
    { el: <div style={{ width: 70, height: 70, background: C.crema, borderRadius: 4 }} />, at: beat(2) + 4 },
  ];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ clipPath: `inset(0 0 0 ${swipe}%)` }}>
        <Bg color={C.vino} glow="rgba(214,165,159,0.15)" />
        <Titulo k={k} n="05" lines={["Dirección", "creativa"]} color={C.crema} accent={C.rosa} />
        <div style={{ position: "absolute", left: 540, top: 1060, transform: `scale(${0.7 + 0.3 * ringIn})`, opacity: ringIn }}>
          <Ring id="dir-out" size={700} r={44} fs={4.6} rotate={k * 0.9} color={C.crema} text="VISIÓN INTEGRAL DE MARCA · VISIÓN INTEGRAL DE MARCA · " />
          <Ring id="dir-in" size={700} r={31} fs={3.4} rotate={-k * 1.4} color={C.rosa} text="BRANDING · MARKETING · SOCIAL MEDIA · CONTENT CREATION · " />
          <svg width={700} height={700} viewBox="0 0 100 100" style={{ position: "absolute", left: -350, top: -350 }}>
            <circle cx={50} cy={50} r={48.5} fill="none" stroke={C.rosa} strokeOpacity={0.45} strokeWidth={0.25} />
            <circle cx={50} cy={50} r={37.5} fill="none" stroke={C.rosa} strokeOpacity={0.45} strokeWidth={0.25} />
            <circle cx={50} cy={50} r={26} fill="none" stroke={C.rosa} strokeOpacity={0.3} strokeWidth={0.25} />
          </svg>
          {orbit.map((o, i) => {
            const p = ip(k, [o.at, o.at + 8], [0, 1]);
            const a = (i / orbit.length) * Math.PI * 2 + k * 0.035;
            const R = 205;
            return (
              <div key={i} style={{ position: "absolute", left: Math.cos(a) * R, top: Math.sin(a) * R, transform: `translate(-50%,-50%) scale(${p})` }}>
                {o.el}
              </div>
            );
          })}
          <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(-50%,-50%) scale(${grow * (1 + 0.12 * Math.sin(k / 4))}) rotate(${k * 1.5}deg)` }}>
            <Star size={110} color={grow > 1.5 ? C.crema : C.rosa} />
          </div>
        </div>
        <Grain />
        <AbsoluteFill style={{ background: C.crema, opacity: cream }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
    </AbsoluteFill>
  );
};

