import React, { createContext, useContext } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

/* Desenfoque de movimiento propio, sin GPU: dibuja la escena varias veces
   en instantes ligeramente anteriores y las promedia (cada copia encima
   con opacidad 1/n, así todas pesan igual). Las escenas leen el cuadro
   con useF() en vez de useCurrentFrame() para poder desplazarse. */
const Desfase = createContext(0);

export const useF = () => useCurrentFrame() + useContext(Desfase);

export const Blur: React.FC<{
  on: boolean;
  samples?: number;
  shutter?: number; // fracción de cuadro que dura la "exposición"
  children: React.ReactNode;
}> = ({ on, samples = 8, shutter = 0.6, children }) => {
  const base = useContext(Desfase);
  if (!on) return <>{children}</>;
  return (
    <AbsoluteFill>
      {Array.from({ length: samples }, (_, i) => (
        <AbsoluteFill key={i} style={{ opacity: 1 / (i + 1) }}>
          <Desfase.Provider value={base - (shutter * i) / (samples - 1)}>{children}</Desfase.Provider>
        </AbsoluteFill>
      ))}
    </AbsoluteFill>
  );
};
