import React, { useEffect, useState } from "react";
import { AbsoluteFill, Audio, continueRender, delayRender, interpolate, Sequence, staticFile } from "remotion";
import "@fontsource/bodoni-moda/400.css";
import "@fontsource/bodoni-moda/400-italic.css";
import "@fontsource/bodoni-moda/500.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "@fontsource/pinyon-script/400.css";
import { FADE_OUT, MUSICA, VOLUMEN } from "./audio";
import { Conceptos, Final } from "./final";
import { Inicio } from "./inicio";
import { Servicios } from "./rueda";
import { Historia, Sobre } from "./sobre";
import { DUR, S, W } from "./tema";

function useFonts() {
  const [handle] = useState(() => delayRender("Cargando tipografías"));
  useEffect(() => {
    const faces = ['400 40px "Bodoni Moda"', 'italic 400 40px "Bodoni Moda"', '500 40px "Bodoni Moda"', '400 40px "Jost"', '500 40px "Jost"', '400 40px "Pinyon Script"'];
    Promise.all(faces.map((f) => document.fonts.load(f, "LÉAMEÓáéíóúō")))
      .then(() => continueRender(handle))
      .catch(() => continueRender(handle));
  }, [handle]);
}

/* [escena, inicio, duración, capa] — algunas se enciman para la transición */
const ESCENAS: [React.FC, number, number, number][] = [
  [Inicio, 0, 180, 1],
  [Sobre, 180, 60, 2],
  [Historia, 240, 120, 3],
  [Servicios, 360, 270, 4],
  [Final, 750, 150, 5],
  [Conceptos, 610, 168, 6], // sus franjas tapan el final de la rueda y destapan la retícula
];

export const Marca: React.FC<{ guias: boolean }> = ({ guias }) => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: "#f1ebe3" }}>
      {ESCENAS.map(([Comp, from, dur, z], i) => (
        <Sequence key={i} from={from} durationInFrames={dur} style={{ zIndex: z }}>
          <Comp />
        </Sequence>
      ))}
      {MUSICA && (
        <Audio
          src={staticFile(MUSICA)}
          volume={(f) => VOLUMEN * interpolate(f, [DUR - FADE_OUT, DUR], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
        />
      )}
      {guias && (
        <div style={{ position: "absolute", left: S.left, top: S.top, width: S.right - S.left, height: S.bottom - S.top, border: "3px dashed rgba(0,200,200,.8)", zIndex: 99 }}>
          <div style={{ position: "absolute", right: -(W - S.right), top: 0, width: 3 }} />
        </div>
      )}
    </AbsoluteFill>
  );
};
