import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Bg, Eyebrow, Grain, Logo, Rise, Seal, Stamp, Star, WriteOn } from "../elements";
import { accel, beat, C, F, H, inOut, ip, poly, tornLine, W } from "../theme";

/* Borde rasgado de la carta (porcentajes), igual que torn() de la landing. */
function tornPct(seed: number, depth: number) {
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647) * depth;
  const pts: string[] = [];
  const step = 2.5;
  for (let x = 0; x <= 100; x += step) pts.push(`${x}% ${rnd().toFixed(2)}%`);
  for (let y = step; y <= 100; y += step * 0.8) pts.push(`${(100 - rnd() * 0.8).toFixed(2)}% ${y}%`);
  for (let x = 100; x >= 0; x -= step) pts.push(`${x}% ${(100 - rnd()).toFixed(2)}%`);
  for (let y = 100; y >= step; y -= step * 0.8) pts.push(`${(rnd() * 0.8).toFixed(2)}% ${y}%`);
  return `polygon(${pts.join(",")})`;
}
const TORN_BACK = tornPct(7, 1.6);
const TORN_FRONT = tornPct(41, 1.9);

/* ── 1 · 0–3 s: el sello "L" se rompe y se abre el sobre ─────────────── */
export const Sobre: React.FC = () => {
  const f = useCurrentFrame();
  const EW = 860;
  const EH = Math.round(EW / 1.45); // 593
  const ex = (W - EW) / 2;
  const ey = 1010 - EH / 2;

  const enter = ip(f, [0, 16], [0, 1]);
  const shake = f >= beat(1) && f < beat(2) ? Math.sin(f * 2.4) * ip(f, [beat(1), beat(2)], [1, 7]) : 0;
  const crack = ip(f, [beat(2), beat(2) + 20], [0, 1], (t) => t);
  const flap = ip(f, [36, 56], [0, 180], inOut);
  const flapScale = flap < 90 ? 1 : 1 - ((flap - 90) / 90) * 0.387;
  const cardTop = ip(f, [46, 68], [0.64, -0.34]);
  const zoom = ip(f, [66, 90], [1, 8], accel);
  const whiteout = ip(f, [80, 89], [0, 1], (t) => t);
  const cardCY = ey + (cardTop + 0.48) * EH;

  return (
    <AbsoluteFill>
      <Bg color={C.profundo} glow="rgba(214,165,159,0.10)" />
      <Eyebrow
        color={C.rosa}
        size={30}
        style={{ position: "absolute", top: 300, width: "100%", textAlign: "center", opacity: ip(f, [6, 20], [0, 1]) * (1 - ip(f, [60, 70], [0, 1])) }}
      >
        Estudio creativo · Querétaro
      </Eyebrow>

      <AbsoluteFill
        style={{
          transform: `scale(${zoom})`,
          transformOrigin: `${W / 2}px ${cardCY}px`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: ex,
            top: ey,
            width: EW,
            height: EH,
            transform: `translateY(${(1 - enter) * 120 + Math.sin(f / 9) * 4}px) rotate(${-4 + shake * 0.15}deg) scale(${0.9 + 0.1 * enter})`,
            opacity: enter,
            perspective: 1800,
          }}
        >
          {/* sombra */}
          <div style={{ position: "absolute", left: "6%", right: "6%", bottom: -40, height: 70, borderRadius: "50%", background: "rgba(20,4,4,.7)", filter: "blur(30px)" }} />
          {/* interior */}
          <div style={{ position: "absolute", inset: 0, background: C.crema, borderRadius: 6 }}>
            <div style={{ position: "absolute", inset: 0, background: "rgba(74,26,28,.08)", borderRadius: 6 }} />
          </div>
          {/* solapa (abierta queda detrás de la carta) */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 0,
              height: "62%",
              transformOrigin: "top",
              transform: `rotateX(${flap}deg) scaleY(${flapScale})`,
              zIndex: flap < 90 ? 5 : 1,
            }}
          >
            <svg viewBox="0 0 145 62" preserveAspectRatio="none" style={{ width: "100%", height: "100%", overflow: "visible" }}>
              <polygon points="0,0 145,0 72.5,62" fill={flap < 90 ? "#eadfd2" : "#e4d6c8"} />
              <polyline points="0,0 72.5,62 145,0" fill="none" stroke="rgba(74,26,28,.22)" strokeWidth={0.4} />
            </svg>
          </div>
          {/* carta */}
          <div style={{ position: "absolute", inset: 0, zIndex: 2, clipPath: "inset(-200% -40% 0 -40%)" }}>
            <div style={{ position: "absolute", left: "7%", right: "7%", top: `${cardTop * 100}%`, height: "96%" }}>
              <div style={{ position: "absolute", inset: 0, transform: "translate(4px,9px)", background: "rgba(53,16,15,.25)", clipPath: TORN_BACK }} />
              <div style={{ position: "absolute", inset: 0, background: C.fibra, clipPath: TORN_BACK }} />
              <div
                style={{
                  position: "absolute",
                  inset: 2,
                  background: C.papel,
                  clipPath: TORN_FRONT,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  paddingTop: "9%",
                  color: C.vino,
                }}
              >
                <Logo size={104} />
                <div style={{ width: 70, height: 2, background: C.rosa, marginTop: 30 }} />
                <div style={{ fontFamily: F.script, fontSize: 58, marginTop: 24, color: "rgba(74,26,28,.85)" }}>Every brand has a story</div>
              </div>
            </div>
          </div>
          {/* bolsillo frontal */}
          <svg viewBox="0 0 145 100" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 3 }}>
            <polygon points="0,30 72.5,62 145,30 145,100 0,100" fill={C.crema} />
            <polygon points="0,30 72.5,62 0,100" fill="rgba(74,26,28,.035)" />
            <polygon points="145,30 72.5,62 145,100" fill="rgba(74,26,28,.05)" />
            <polyline points="0,100 72.5,62 145,100" fill="none" stroke="rgba(74,26,28,.15)" strokeWidth={0.4} />
            <polyline points="0,30 72.5,62 145,30" fill="none" stroke="rgba(74,26,28,.2)" strokeWidth={0.4} />
          </svg>
          {/* matasellos girando */}
          <div style={{ position: "absolute", right: "-7%", bottom: "-22%", zIndex: 7, transform: "rotate(5deg)" }}>
            <Stamp id="sobre" size={250} rotate={f * 1.6} />
          </div>
          {/* sello de lacre */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "62%",
              zIndex: 6,
              transform: `translate(-50%,-50%) rotate(${shake}deg) scale(${1 + Math.max(0, shake) * 0.01})`,
            }}
          >
            <Seal size={170} crack={crack} />
          </div>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: C.papel, opacity: whiteout }} />
      <Grain />
    </AbsoluteFill>
  );
};

/* ── 2 · 3–6 s: "Every brand has a story" a mano + logo ─────────────── */
const TEAR = tornLine(91, 1000, 16);
const TOP_PART = poly([[0, 0], [W, 0], ...[...TEAR].reverse()]);
const BOTTOM_PART = poly([...TEAR, [W, H], [0, H]]);
const TOP_FIBER = poly([[0, 0], [W, 0], ...[...TEAR].reverse().map(([x, y]) => [x, y + 7] as [number, number])]);
const BOTTOM_FIBER = poly([...TEAR.map(([x, y]) => [x, y - 7] as [number, number]), [W, H], [0, H]]);

const HistoriaContent: React.FC<{ k: number }> = ({ k }) => (
  <AbsoluteFill style={{ background: C.papel }}>
    <AbsoluteFill style={{ transform: `scale(${1 + k * 0.0006})` }}>
      <div style={{ position: "absolute", top: 560, width: "100%", textAlign: "center", fontFamily: F.script, color: C.vino, fontSize: 150, lineHeight: 1.05 }}>
        <WriteOn p={ip(k, [0, 22], [0, 1], (t) => t)} style={{ display: "inline-block" }}>
          Every brand
        </WriteOn>
        <br />
        <WriteOn p={ip(k, [16, 38], [0, 1], (t) => t)} style={{ display: "inline-block" }}>
          has a story
        </WriteOn>
      </div>
      <div style={{ position: "absolute", top: 1010, width: "100%", display: "flex", justifyContent: "center" }}>
        <Logo size={190} t={ip(k, [36, 62], [0, 1], (t) => t)} />
      </div>
      <div
        style={{
          position: "absolute",
          top: 1340,
          left: "50%",
          height: 2,
          width: ip(k, [52, 70], [0, 180]),
          transform: "translateX(-50%)",
          background: C.rosa,
        }}
      />
      <Star
        size={70}
        style={{
          position: "absolute",
          left: 800,
          top: 980,
          transform: `scale(${ip(k, [44, 54], [0, 1]) * (0.85 + 0.15 * Math.sin(k / 3))}) rotate(${k * 2}deg)`,
        }}
      />
    </AbsoluteFill>
    <Grain opacity={0.05} />
  </AbsoluteFill>
);

export const Historia: React.FC = () => {
  const f = useCurrentFrame();
  const k = f - 2; // empieza 2 cuadros antes del corte (fondo igual al final del sobre)
  const r = ip(k, [78, 96], [0, 1], accel);
  if (r === 0) return <HistoriaContent k={k} />;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `translateY(${r * 1150}px) rotate(${r * 5}deg)`, transformOrigin: "100% 50%" }}>
        <AbsoluteFill style={{ background: C.fibra, clipPath: BOTTOM_FIBER }} />
        <AbsoluteFill style={{ clipPath: BOTTOM_PART }}>
          <HistoriaContent k={k} />
        </AbsoluteFill>
      </AbsoluteFill>
      <AbsoluteFill style={{ transform: `translateY(${-r * 1150}px) rotate(${-r * 6}deg)`, transformOrigin: "0% 50%" }}>
        <AbsoluteFill style={{ background: C.fibra, clipPath: TOP_FIBER }} />
        <AbsoluteFill style={{ clipPath: TOP_PART }}>
          <HistoriaContent k={k} />
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ── 3 · 6–9 s: la promesa, en tipografía cinética ──────────────────── */
const Slam: React.FC<{ k: number; at: number; children: React.ReactNode; style: React.CSSProperties }> = ({ k, at, children, style }) => {
  const p = ip(k, [at, at + 8], [0, 1]);
  return (
    <div
      style={{
        position: "absolute",
        left: 80,
        transform: `scale(${1.35 - 0.35 * p})`,
        transformOrigin: "0% 50%",
        filter: `blur(${(1 - p) * 14}px)`,
        opacity: p,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const Promesa: React.FC = () => {
  const f = useCurrentFrame();
  const k = f - 12; // 0 = segundo 6
  const STAMP = 380;
  const SX = 540;
  const SY = 1430; // el matasellos entra debajo del texto, sin taparlo
  const appear = ip(k, [54, 64], [0, 1]);
  const z = ip(k, [72, 96], [1, 18], accel);
  const hole = 29 * (STAMP / 100) * z * (k >= 72 ? 1 : 0);
  const mask = hole > 0 ? `radial-gradient(circle at ${SX}px ${SY}px, transparent ${hole}px, #000 ${hole + 1}px)` : undefined;

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ WebkitMaskImage: mask, maskImage: mask }}>
        <Bg color={C.vino} glow="rgba(214,165,159,0.12)" />
        <AbsoluteFill style={{ transform: `translateY(${-k * 0.5}px)` }}>
          <Slam k={k} at={-4} style={{ top: 400, fontFamily: F.display, fontSize: 150, color: C.crema }}>Branding,</Slam>
          <Slam k={k} at={10} style={{ top: 570, fontFamily: F.display, fontStyle: "italic", fontSize: 150, color: C.rosa }}>marketing</Slam>
          <Slam k={k} at={22} style={{ top: 740, fontFamily: F.display, fontSize: 150, color: C.crema }}>y contenido</Slam>
          <div style={{ position: "absolute", left: 80, top: 990, fontFamily: F.sans, fontSize: 50, letterSpacing: "0.04em", color: "rgba(241,235,227,.85)", lineHeight: 1.35 }}>
            <Rise p={ip(k, [30, 40], [0, 1], (t) => t)}>para marcas que quieren</Rise>
            <Rise p={ip(k, [34, 44], [0, 1], (t) => t)}>verse</Rise>
          </div>
          <WriteOn p={ip(k, [38, 52], [0, 1], (t) => t)} style={{ position: "absolute", left: 80, top: 1130, fontFamily: F.display, fontStyle: "italic", fontSize: 116, color: C.rosa }}>
            como lo que son.
          </WriteOn>
        </AbsoluteFill>
        <Grain />
      </AbsoluteFill>
      {appear > 0 && (
        <div
          style={{
            position: "absolute",
            left: SX - STAMP / 2,
            top: SY - STAMP / 2,
            transform: `scale(${appear * z}) rotate(${k * 3}deg)`,
            opacity: ip(k, [86, 96], [1, 0]),
          }}
        >
          <Stamp id="promesa" size={STAMP} rotate={k * 2} ring={k >= 72} />
        </div>
      )}
    </AbsoluteFill>
  );
};
