import React from "react";
import { AbsoluteFill, Img, spring, staticFile, useCurrentFrame } from "remotion";
import { Bg, Eyebrow, Grain, Logo, Rise, Seal, Stamp, Star, WriteOn } from "../elements";
import { C, F, FPS, H, inOut, ip, W } from "../theme";

/* ── 5 · 22–28 s: conceptos del estudio (no son clientes) ───────────── */
const CONCEPTOS = [
  { img: "propuestas/aurora.jpg", kind: "Concepto · Café", name: "AurorA", rot: -3.5, from: -16 },
  { img: "propuestas/mora.jpg", kind: "Concepto · Matcha", name: "Mōra Matcha", rot: 2.5, from: 14 },
  { img: "propuestas/leame-telefono.jpg", kind: "Campaña propia", name: "LÉAME", rot: -1, from: -10 },
];

export const Conceptos: React.FC = () => {
  const k = useCurrentFrame();
  const exit = ip(k, [166, 180], [H, 0], inOut);
  const CW = 600;
  const CH = 750;
  return (
    <AbsoluteFill>
      <Bg color={C.crema} glow="rgba(214,165,159,0.3)" />
      <div style={{ position: "absolute", left: 80, top: 270, width: 860 }}>
        <Eyebrow color="rgba(74,26,28,.75)" size={30} style={{ opacity: ip(k, [0, 8], [0, 1]) }}>
          Propuestas
        </Eyebrow>
        <Rise p={ip(k, [2, 14], [0, 1], (t) => t)} style={{ marginTop: 10 }}>
          <div style={{ fontFamily: F.display, fontSize: 80, lineHeight: 1.05, color: C.vino }}>
            Conceptos <span style={{ fontStyle: "italic" }}>del estudio</span>
          </div>
        </Rise>
        <div
          style={{
            display: "inline-block",
            marginTop: 16,
            padding: "10px 24px",
            borderRadius: 999,
            background: C.vino,
            color: C.crema,
            fontFamily: F.sans,
            fontWeight: 500,
            fontSize: 30,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            opacity: ip(k, [8, 16], [0, 1]),
            transform: `scale(${ip(k, [8, 16], [0.8, 1])})`,
          }}
        >
          No son clientes
        </div>
      </div>

      {CONCEPTOS.map((c, i) => {
        const at = 6 + i * 58;
        const s = spring({ frame: k - at, fps: FPS, config: { damping: 14, mass: 0.9 } });
        if (k < at) return null;
        const life = k - at;
        const settle = i < 2 ? ip(k, [at + 58, at + 70], [0, 1]) : 0; // se hace a un lado al caer la siguiente
        return (
          <div
            key={c.name}
            style={{
              position: "absolute",
              left: 510 - CW / 2 - 20,
              top: 540,
              width: CW + 40,
              padding: 20,
              paddingBottom: 20,
              background: C.papel,
              boxShadow: "0 40px 60px -30px rgba(53,16,15,.55)",
              transform: `translateY(${(1 - s) * -1500 + Math.sin(life / 18) * 5}px) rotate(${c.rot + (1 - s) * c.from + settle * (i === 0 ? -6 : 6)}deg) translateX(${settle * (i === 0 ? -40 : 40)}px) scale(${1 - settle * 0.04})`,
            }}
          >
            <div style={{ width: CW, height: CH, overflow: "hidden", background: C.fibra }}>
              <Img
                src={staticFile(c.img)}
                style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.02 + life * 0.0009})` }}
              />
            </div>
          </div>
        );
      })}

      {/* pie de la tarjeta actual */}
      {CONCEPTOS.map((c, i) => {
        const at = 6 + i * 58;
        const p = ip(k, [at + 10, at + 20], [0, 1]) * (i < 2 ? 1 - ip(k, [at + 56, at + 62], [0, 1]) : 1);
        if (p <= 0) return null;
        return (
          <div key={c.name} style={{ position: "absolute", left: 80, top: 1356, width: 860, textAlign: "center", opacity: p, transform: `translateY(${(1 - p) * 24}px)` }}>
            <Eyebrow color="rgba(74,26,28,.75)" size={28}>
              {c.kind}
            </Eyebrow>
            <div style={{ fontFamily: F.display, fontSize: 70, lineHeight: 1.05, color: C.vino, marginTop: 4 }}>{c.name}</div>
          </div>
        );
      })}
      <Grain opacity={0.05} />
      {/* salida: barrido vino que sube */}
      <AbsoluteFill style={{ background: C.profundo, clipPath: `inset(${exit}px 0 0 0)` }} />
    </AbsoluteFill>
  );
};

/* ── 6 · 28–31 s: proceso ───────────────────────────────────────────── */
const PASOS = ["Ideas", "Strategy", "Visuals", "Impact"];

export const Proceso: React.FC = () => {
  const k = useCurrentFrame();
  const step = 22;
  return (
    <AbsoluteFill>
      <Bg color={C.profundo} glow="rgba(214,165,159,0.12)" />
      <Eyebrow color={C.rosa} size={30} style={{ position: "absolute", left: 80, top: 290, opacity: ip(k, [0, 8], [0, 1]) }}>
        Proceso · Cómo trabajamos
      </Eyebrow>
      {PASOS.map((w, i) => {
        const at = i * step;
        const active = k >= at && (i === PASOS.length - 1 || k < at + step);
        const done = k >= at + step && i < PASOS.length - 1;
        const letters = w.split("");
        return (
          <div key={w} style={{ position: "absolute", left: 80, top: 400 + i * 230, display: "flex", alignItems: "baseline", gap: 28 }}>
            <div style={{ fontFamily: F.sans, fontWeight: 500, fontSize: 34, letterSpacing: "0.1em", color: C.rosa, width: 64, opacity: ip(k, [at, at + 6], [0, 1]) }}>
              0{i + 1}
            </div>
            <div
              style={{
                display: "flex",
                fontFamily: F.display,
                fontStyle: i % 2 ? "italic" : "normal",
                fontSize: 180,
                lineHeight: 1.05,
                color: done ? "transparent" : active ? C.crema : C.crema,
                WebkitTextStroke: done ? `1.5px ${C.rosa}` : undefined,
                transform: `scale(${active ? 1 + (k - at) * 0.0015 : 1})`,
                transformOrigin: "0% 80%",
              }}
            >
              {letters.map((l, j) => (
                <span key={j} style={{ display: "inline-block", overflow: "hidden" }}>
                  <span style={{ display: "inline-block", transform: `translateY(${(1 - ip(k, [at + j * 1.2, at + j * 1.2 + 8], [0, 1])) * 110}%)` }}>{l}</span>
                </span>
              ))}
            </div>
          </div>
        );
      })}
      {/* línea de avance */}
      <div style={{ position: "absolute", left: 80, top: 1360, width: 860, height: 2, background: "rgba(214,165,159,.25)" }} />
      <div style={{ position: "absolute", left: 80, top: 1360, width: ip(k, [0, 88], [0, 860], (t) => t), height: 2, background: C.rosa }} />
      {PASOS.map((_, i) => (
        <div key={i} style={{ position: "absolute", left: 80 + (i / 3) * 860 - 9, top: 1352, width: 18, height: 18, borderRadius: "50%", background: k >= i * step ? C.rosa : C.profundo, border: `2px solid ${C.rosa}` }} />
      ))}
      <Grain />
    </AbsoluteFill>
  );
};

/* ── 7 · 31–35 s: cierre ────────────────────────────────────────────── */
export const Cierre: React.FC = () => {
  const f = useCurrentFrame();
  const k = f - 4; // 0 = segundo 31
  const band = ip(f, [0, 18], [-520, W + 40], inOut);
  const press = ip(k, [2, 12], [0, 1]);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ clipPath: `inset(0 ${Math.max(0, W - band)}px 0 0)` }}>
        <Bg color={C.vino} glow="rgba(214,165,159,0.16)" />
        <AbsoluteFill style={{ transform: `scale(${1 + Math.max(0, k) * 0.0003})` }}>
          {/* sello "L" dentro del matasellos que gira */}
          <div style={{ position: "absolute", left: 510, top: 440 }}>
            <div style={{ position: "absolute", left: -150, top: -150, opacity: ip(k, [6, 16], [0, 1]) }}>
              <Stamp id="cierre" size={300} rotate={k * 1.4} ring />
            </div>
            <div style={{ position: "absolute", left: -78, top: -78, transform: `scale(${1.7 - 0.7 * press}) rotate(${(1 - press) * -20}deg)`, opacity: press }}>
              <Seal size={156} />
            </div>
          </div>
          <div style={{ position: "absolute", top: 650, left: 80, width: 860, display: "flex", justifyContent: "center" }}>
            <Logo size={210} color={C.crema} t={ip(k, [8, 30], [0, 1], (t) => t)} />
          </div>
          <div style={{ position: "absolute", top: 985, left: 510, height: 2, width: ip(k, [26, 40], [0, 200]), transform: "translateX(-50%)", background: C.rosa }} />
          <div style={{ position: "absolute", top: 1020, left: 80, width: 860, textAlign: "center", fontFamily: F.display, fontStyle: "italic", fontSize: 100, lineHeight: 1.08, color: C.rosa }}>
            <WriteOn p={ip(k, [28, 46], [0, 1], (t) => t)} style={{ display: "inline-block" }}>
              Ideas speak
            </WriteOn>
            <br />
            <WriteOn p={ip(k, [38, 56], [0, 1], (t) => t)} style={{ display: "inline-block" }}>
              louder here.
            </WriteOn>
          </div>
          <div style={{ position: "absolute", top: 1290, left: 80, width: 860, textAlign: "center", color: C.crema }}>
            <Rise p={ip(k, [56, 68], [0, 1], (t) => t)}>
              <div style={{ fontFamily: F.sans, fontWeight: 500, fontSize: 60, letterSpacing: "0.02em" }}>@leame_creative</div>
            </Rise>
            <Rise p={ip(k, [62, 74], [0, 1], (t) => t)}>
              <div style={{ fontFamily: F.sans, fontWeight: 500, fontSize: 36, letterSpacing: "0.24em", textTransform: "uppercase", color: C.rosa, marginTop: 10 }}>
                Escríbenos por DM
              </div>
            </Rise>
          </div>
          <Star size={54} style={{ position: "absolute", left: 830, top: 990, transform: `scale(${ip(k, [44, 52], [0, 1]) * (0.8 + 0.2 * Math.sin(k / 4))}) rotate(${k * 2}deg)` }} />
        </AbsoluteFill>
        <Grain />
      </AbsoluteFill>
      {/* barrido crema que cruza y deja ver el cierre */}
      <div style={{ position: "absolute", top: 0, left: band, width: 520, height: H, background: C.crema, opacity: f < 20 ? 1 : 0 }} />
    </AbsoluteFill>
  );
};
