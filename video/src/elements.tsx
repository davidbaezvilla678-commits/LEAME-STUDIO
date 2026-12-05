import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, F, ip } from "./theme";

/* Grano de papel en movimiento: ruido SVG que cambia cada 2 cuadros.
   Así la imagen nunca está totalmente quieta. */
export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.07 }) => {
  const f = useCurrentFrame();
  const seed = Math.floor(f / 2) % 50;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "overlay", opacity }}>
      <svg width="100%" height="100%">
        <filter id={`grain-${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={seed} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain-${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};

/* Fondo de color con una luz suave que se desplaza. */
export const Bg: React.FC<{ color: string; glow?: string; children?: React.ReactNode }> = ({
  color,
  glow = "rgba(255,255,255,0.07)",
  children,
}) => {
  const f = useCurrentFrame();
  const x = 50 + Math.sin(f / 40) * 18;
  const y = 40 + Math.cos(f / 55) * 12;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(70% 45% at ${x}% ${y}%, ${glow}, transparent 70%), ${color}`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/* Destello de cuatro puntas (el de sus publicaciones y de la landing). */
export const Star: React.FC<{ size: number; color?: string; style?: React.CSSProperties }> = ({
  size,
  color = C.rosa,
  style,
}) => (
  <svg viewBox="0 0 20 20" width={size} height={size} style={style}>
    <path
      d="M10 0 C10.9 7.2 12.8 9.1 20 10 C12.8 10.9 10.9 12.8 10 20 C9.1 12.8 7.2 10.9 0 10 C7.2 9.1 9.1 7.2 10 0Z"
      fill={color}
    />
  </svg>
);

/* Matasellos redondo con texto que gira (Stamp.tsx de la landing).
   `ring`: solo el anillo, con el centro vacío (para hacer zoom a través). */
export const Stamp: React.FC<{
  id: string;
  size: number;
  rotate: number;
  text?: string;
  ring?: boolean;
  style?: React.CSSProperties;
}> = ({ id, size, rotate, text = "IDEAS SPEAK LOUDER HERE · THINK LÉAME · ", ring = false, style }) => {
  const len = Math.round(2 * Math.PI * 38);
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} style={{ overflow: "visible", ...style }}>
      <defs>
        <path id={`st-${id}`} d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
      </defs>
      {ring ? (
        <path
          d="M50 2 a48 48 0 1 1 0 96 a48 48 0 1 1 0 -96 Z M50 21 a29 29 0 1 0 0 58 a29 29 0 1 0 0 -58 Z"
          fill={C.profundo}
          fillRule="evenodd"
        />
      ) : (
        <circle cx="50" cy="50" r="48" fill={C.profundo} fillOpacity={0.92} />
      )}
      <circle cx="50" cy="50" r="46" fill="none" stroke={C.rosa} strokeOpacity={0.5} strokeWidth={0.5} />
      <circle cx="50" cy="50" r="29" fill="none" stroke={C.rosa} strokeOpacity={0.5} strokeWidth={0.5} />
      <g transform={`rotate(${rotate} 50 50)`}>
        <text fill={C.crema} style={{ fontFamily: F.sans, fontSize: 7.4, fontWeight: 500 }}>
          <textPath href={`#st-${id}`} textLength={len} lengthAdjust="spacing">
            {text + " "}
          </textPath>
        </text>
      </g>
      {!ring && (
        <path
          d="M50 37 C51.4 46 54 48.6 63 50 C54 51.4 51.4 54 50 63 C48.6 54 46 51.4 37 50 C46 48.6 48.6 46 50 37Z"
          fill={C.rosa}
        />
      )}
    </svg>
  );
};

/* Sello de lacre con la "L". `crack` 0→1: se parte en dos y cae. */
export const Seal: React.FC<{ size: number; crack?: number }> = ({ size, crack = 0 }) => {
  const half = (side: -1 | 1) => {
    const clip =
      side < 0
        ? "polygon(0 0, 52% 0, 46% 22%, 55% 41%, 45% 60%, 54% 79%, 48% 100%, 0 100%)"
        : "polygon(52% 0, 100% 0, 100% 100%, 48% 100%, 54% 79%, 45% 60%, 55% 41%, 46% 22%)";
    const c = crack;
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          clipPath: clip,
          transform: `translate(${side * c * 70}px, ${c * c * 520}px) rotate(${side * c * 32}deg)`,
          opacity: 1 - Math.max(0, c - 0.6) * 2.5,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            background: `radial-gradient(circle at 38% 32%, #6b2a2c, ${C.vino} 55%, ${C.profundo})`,
            boxShadow: `inset 0 -${size * 0.05}px ${size * 0.1}px rgba(53,16,15,.7), inset 0 ${size * 0.03}px ${size * 0.05}px rgba(214,165,159,.3)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: size * 0.08,
            borderRadius: "50%",
            border: `${Math.max(1, size * 0.012)}px solid rgba(214,165,159,.4)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "grid",
            placeItems: "center",
            fontFamily: F.display,
            fontStyle: "italic",
            fontSize: size * 0.5,
            color: C.rosa,
            lineHeight: 1,
          }}
        >
          L
        </div>
      </div>
    );
  };
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      {crack > 0 && crack < 1 &&
        [0, 1, 2, 3, 4, 5, 6].map((i) => {
          const a = (i / 7) * Math.PI * 2 + 0.4;
          const d = crack * (160 + (i % 3) * 60);
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: size / 2,
                top: size / 2,
                width: 14 + (i % 3) * 6,
                height: 10 + (i % 2) * 8,
                background: i % 2 ? C.rosa : "#6b2a2c",
                clipPath: "polygon(50% 0, 100% 100%, 0 80%)",
                transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d + crack * crack * 300}px) rotate(${i * 70 + crack * 400}deg)`,
                opacity: 1 - crack,
              }}
            />
          );
        })}
      {half(-1)}
      {half(1)}
    </div>
  );
};

/* Logo tipográfico: LÉAME en Bodoni + "CREATIVE STUDIO" espaciado.
   `t` 0→1: las letras suben enmascaradas y el descriptor se abre. */
export const Logo: React.FC<{
  size: number;
  color?: string;
  t?: number;
  style?: React.CSSProperties;
}> = ({ size, color = C.vino, t = 1, style }) => {
  const letters = "LÉAME".split("");
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", color, ...style }}>
      <div
        style={{
          display: "flex",
          fontFamily: F.display,
          fontWeight: 500,
          fontSize: size,
          letterSpacing: "0.06em",
          paddingLeft: "0.06em",
          lineHeight: 1.12,
        }}
      >
        {letters.map((l, i) => {
          const p = Math.min(1, Math.max(0, t * 1.6 - i * 0.12));
          return (
            <span key={i} style={{ display: "inline-block", overflow: "hidden", paddingTop: size * 0.18 }}>
              <span
                style={{
                  display: "inline-block",
                  transform: `translateY(${(1 - out01(p)) * 110}%)`,
                }}
              >
                {l}
              </span>
            </span>
          );
        })}
      </div>
      <div
        style={{
          fontFamily: F.sans,
          fontSize: size * 0.16,
          textTransform: "uppercase",
          letterSpacing: `${0.2 + 0.3 * out01(Math.max(0, t - 0.4) / 0.6)}em`,
          paddingLeft: "0.5em",
          marginTop: size * 0.08,
          opacity: ip(t, [0.4, 0.9], [0, 1]),
        }}
      >
        Creative Studio
      </div>
    </div>
  );
};

/* Curva de salida suave para valores 0→1 sin interpolate. */
export const out01 = (p: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, p)), 3);

/* Etiqueta pequeña espaciada (como .eyebrow de la landing). */
export const Eyebrow: React.FC<{
  children: React.ReactNode;
  color?: string;
  size?: number;
  style?: React.CSSProperties;
}> = ({ children, color = C.vino, size = 30, style }) => (
  <div
    style={{
      fontFamily: F.sans,
      fontWeight: 500,
      fontSize: size,
      letterSpacing: "0.24em",
      textTransform: "uppercase",
      color,
      ...style,
    }}
  >
    {children}
  </div>
);

/* Texto que se "escribe": una máscara que avanza de izquierda a derecha. */
export const WriteOn: React.FC<{ p: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  p,
  children,
  style,
}) => {
  const x = p * 115 - 10;
  return (
    <div
      style={{
        WebkitMaskImage: `linear-gradient(90deg, #000 ${x}%, transparent ${x + 10}%)`,
        maskImage: `linear-gradient(90deg, #000 ${x}%, transparent ${x + 10}%)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/* Palabra que sube desde una máscara. */
export const Rise: React.FC<{ p: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  p,
  children,
  style,
}) => (
  <div style={{ overflow: "hidden", paddingBottom: "0.08em", ...style }}>
    <div style={{ transform: `translateY(${(1 - out01(p)) * 105}%)` }}>{children}</div>
  </div>
);

/* Encabezado de servicio: número + nombre. */
export const ServiceTitle: React.FC<{
  n: string;
  title: string;
  f: number;
  color: string;
  accent: string;
  size?: number;
}> = ({ n, title, f, color, accent, size = 150 }) => (
  <div style={{ position: "absolute", left: 80, top: 270, width: 860 }}>
    <Eyebrow color={accent} size={32} style={{ opacity: ip(f, [0, 8], [0, 1]) }}>
      {n} · Servicio
    </Eyebrow>
    <Rise p={ip(f, [2, 16], [0, 1], (t) => t)} style={{ marginTop: 18 }}>
      <div style={{ fontFamily: F.display, fontSize: size, lineHeight: 1, color }}>{title}</div>
    </Rise>
  </div>
);
