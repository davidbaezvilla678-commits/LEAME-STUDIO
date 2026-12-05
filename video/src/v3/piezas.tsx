import React from "react";
import { FONT, K } from "./tema";

/* Logotipo tipográfico de la landing: LÉAME + "CREATIVE STUDIO".
   `relleno` 0 → solo contorno, 1 → letra sólida. */
export const Logo: React.FC<{
  size: number;
  color?: string;
  relleno?: number;
  sub?: number;
  style?: React.CSSProperties;
}> = ({ size, color = K.vino, relleno = 1, sub = 1, style }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", color, ...style }}>
    <div
      style={{
        fontFamily: FONT.serif,
        fontWeight: 500,
        fontSize: size,
        lineHeight: 1,
        letterSpacing: "0.06em",
        paddingLeft: "0.06em",
        whiteSpace: "nowrap",
        color: relleno >= 1 ? color : "transparent",
        WebkitTextStroke: relleno < 1 ? `${Math.max(1.5, size * 0.008)}px ${color}` : undefined,
        position: "relative",
      }}
    >
      LÉAME
      {relleno > 0 && relleno < 1 && (
        <span
          style={{
            position: "absolute",
            inset: 0,
            paddingLeft: "0.06em",
            color,
            WebkitTextStroke: "0",
            clipPath: `inset(${(1 - relleno) * 100}% 0 0 0)`,
          }}
        >
          LÉAME
        </span>
      )}
    </div>
    <div
      style={{
        fontFamily: FONT.sans,
        fontSize: size * 0.13,
        letterSpacing: "0.5em",
        paddingLeft: "0.5em",
        textTransform: "uppercase",
        marginTop: size * 0.14,
        opacity: sub,
        whiteSpace: "nowrap",
      }}
    >
      Creative Studio
    </div>
  </div>
);

/* Destello de cuatro puntas. */
export const Destello: React.FC<{ size: number; color?: string; style?: React.CSSProperties }> = ({
  size,
  color = K.rosa,
  style,
}) => (
  <svg viewBox="0 0 20 20" width={size} height={size} style={style}>
    <path d="M10 0 C10.9 7.2 12.8 9.1 20 10 C12.8 10.9 10.9 12.8 10 20 C9.1 12.8 7.2 10.9 0 10 C7.2 9.1 9.1 7.2 10 0Z" fill={color} />
  </svg>
);

/* Sello "L" plano. */
export const Sello: React.FC<{ size: number; fondo?: string; letra?: string }> = ({
  size,
  fondo = K.vino,
  letra = K.rosa,
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      background: fondo,
      display: "grid",
      placeItems: "center",
      fontFamily: FONT.serif,
      fontStyle: "italic",
      fontSize: size * 0.56,
      lineHeight: 1,
      color: letra,
    }}
  >
    <span style={{ transform: "translateY(-4%)" }}>L</span>
  </div>
);

/* Iconos de línea (24×24, trazo uniforme). */
const ICONOS: Record<string, React.ReactNode> = {
  sobre: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" />
      <path d="M2.5 5.5 L12 13 L21.5 5.5" />
    </>
  ),
  pluma: (
    <>
      <path d="M12 2.5 L18 9 L12 21.5 L6 9 Z" />
      <path d="M12 21.5 V13" />
      <circle cx="12" cy="11.5" r="1.4" />
    </>
  ),
  camara: (
    <>
      <rect x="2.5" y="7" width="19" height="12.5" rx="1.5" />
      <path d="M8 7 L9.5 4.5 H14.5 L16 7" />
      <circle cx="12" cy="13" r="3.6" />
    </>
  ),
  ojo: (
    <>
      <path d="M2 12 C5.5 6 18.5 6 22 12 C18.5 18 5.5 18 2 12 Z" />
      <circle cx="12" cy="12" r="3.2" />
    </>
  ),
  cuadricula: (
    <>
      <rect x="3" y="3" width="18" height="18" />
      <path d="M9 3 V21 M15 3 V21 M3 9 H21 M3 15 H21" />
    </>
  ),
  paleta: (
    <>
      <circle cx="8" cy="8" r="4.5" />
      <circle cx="16" cy="8" r="4.5" />
      <circle cx="12" cy="15.5" r="4.5" />
    </>
  ),
};

export const Icono: React.FC<{ name: keyof typeof ICONOS | string; size: number; color: string; style?: React.CSSProperties }> = ({
  name,
  size,
  color,
  style,
}) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={1.4} strokeLinejoin="round" style={style}>
    {ICONOS[name]}
  </svg>
);

/* Etiqueta pequeña espaciada. */
export const Etiqueta: React.FC<{ children: React.ReactNode; color: string; size?: number; style?: React.CSSProperties }> = ({
  children,
  color,
  size = 28,
  style,
}) => (
  <div
    style={{
      fontFamily: FONT.sans,
      fontWeight: 500,
      fontSize: size,
      letterSpacing: "0.24em",
      textTransform: "uppercase",
      color,
      whiteSpace: "nowrap",
      ...style,
    }}
  >
    {children}
  </div>
);

/* Matasellos de la landing (Stamp.tsx): disco vino profundo, anillos rosa,
   texto crema que gira y destello rosa al centro. */
export const Matasellos: React.FC<{ id: string; size: number; rotate: number; style?: React.CSSProperties }> = ({ id, size, rotate, style }) => {
  const len = Math.round(2 * Math.PI * 38);
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} style={{ overflow: "visible", ...style }}>
      <defs>
        <path id={`mt-${id}`} d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
      </defs>
      <circle cx="50" cy="50" r="48" fill="#35100f" fillOpacity={0.92} />
      <circle cx="50" cy="50" r="46" fill="none" stroke="#d6a59f" strokeOpacity={0.45} strokeWidth={0.5} />
      <circle cx="50" cy="50" r="29" fill="none" stroke="#d6a59f" strokeOpacity={0.45} strokeWidth={0.5} />
      <g transform={`rotate(${rotate} 50 50)`}>
        <text fill="#f1ebe3" style={{ fontFamily: FONT.sans, fontSize: 7.4, fontWeight: 500 }}>
          <textPath href={`#mt-${id}`} textLength={len} lengthAdjust="spacing">
            {"IDEAS SPEAK LOUDER HERE · THINK LÉAME · "}
          </textPath>
        </text>
      </g>
      <path d="M50 37 C51.4 46 54 48.6 63 50 C54 51.4 51.4 54 50 63 C48.6 54 46 51.4 37 50 C46 48.6 48.6 46 50 37Z" fill="#d6a59f" />
    </svg>
  );
};

/* Sello de lacre de la landing: vino con brillo y "L" rosa. */
export const SelloLacre: React.FC<{ size: number }> = ({ size }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      background: "radial-gradient(circle at 38% 32%, #6b2a2c, #4a1a1c 55%, #35100f)",
      display: "grid",
      placeItems: "center",
      position: "relative",
    }}
  >
    <div style={{ position: "absolute", inset: size * 0.08, borderRadius: "50%", border: `${Math.max(1, size * 0.014)}px solid rgba(214,165,159,.45)` }} />
    <span style={{ fontFamily: FONT.serif, fontStyle: "italic", fontSize: size * 0.5, lineHeight: 1, color: "#d6a59f", transform: "translateY(-4%)" }}>L</span>
  </div>
);
