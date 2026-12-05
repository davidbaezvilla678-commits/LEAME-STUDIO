import React, { useEffect, useState } from "react";
import { AbsoluteFill, Audio, continueRender, delayRender, interpolate, Sequence, staticFile } from "remotion";
import "@fontsource/bodoni-moda/400.css";
import "@fontsource/bodoni-moda/400-italic.css";
import "@fontsource/bodoni-moda/500.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "@fontsource/pinyon-script/400.css";
import { FADE_OUT, MUSICA, VOLUMEN } from "./audio";
import { Historia, Promesa, Sobre } from "./scenes/Apertura";
import { Branding, Contenido, Direccion, Marketing, Social } from "./scenes/Servicios";
import { Cierre, Conceptos, Proceso } from "./scenes/Final";
import { C, DURATION, SAFE, T, W } from "./theme";

/* Espera a que carguen las tipografías antes de dibujar cualquier cuadro. */
function useFonts() {
  const [handle] = useState(() => delayRender("Cargando tipografías"));
  useEffect(() => {
    const faces = [
      '400 40px "Bodoni Moda"',
      'italic 400 40px "Bodoni Moda"',
      '500 40px "Bodoni Moda"',
      '400 40px "Jost"',
      '500 40px "Jost"',
      '400 40px "Pinyon Script"',
    ];
    Promise.all(faces.map((f) => document.fonts.load(f, "LÉAMEÓáéíóú")))
      .then(() => continueRender(handle))
      .catch(() => continueRender(handle));
  }, [handle]);
}

/* Escenas: [inicio, duración, capa]. Algunas empiezan unos cuadros antes de
   su segundo oficial porque la transición las deja ver por debajo/encima. */
const ESCENAS: [React.FC, number, number, number][] = [
  [Sobre, T.sobre[0], 90, 10],
  [Historia, 88, 98, 30], // se rasga encima de la promesa
  [Promesa, 168, 108, 20], // zoom por el sello encima de branding
  [Branding, 252, T.branding[1] - 252, 10],
  [Marketing, T.marketing[0], 430 - T.marketing[0], 10],
  [Social, 412, T.social[1] - 412, 20], // entra por las letras de LÉAME
  [Contenido, 490, T.contenido[1] - 490, 30], // entra con tarjetas que caen
  [Direccion, 576, T.direccion[1] - 576, 40], // destello + barrido
  [Conceptos, T.conceptos[0], 180, 50],
  [Proceso, T.proceso[0], 90, 50],
  [Cierre, 926, DURATION - 926, 60], // barrido crema
];

export const Presentacion: React.FC<{ guias: boolean }> = ({ guias }) => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: C.profundo }}>
      {ESCENAS.map(([Escena, from, dur, z], i) => (
        <Sequence key={i} from={from} durationInFrames={dur} style={{ zIndex: z }} name={Escena.name}>
          <Escena />
        </Sequence>
      ))}
      {MUSICA && (
        <Audio
          src={staticFile(MUSICA)}
          volume={(f) => interpolate(f, [DURATION - FADE_OUT, DURATION], [VOLUMEN, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
        />
      )}
      {guias && (
        <AbsoluteFill style={{ zIndex: 100, pointerEvents: "none" }}>
          <div style={{ position: "absolute", left: SAFE.left, top: SAFE.top, width: SAFE.right - SAFE.left, height: SAFE.bottom - SAFE.top, outline: "3px dashed #00e5ff" }} />
          <div style={{ position: "absolute", left: 0, top: 0, width: W, height: SAFE.top, background: "rgba(0,229,255,.12)" }} />
          <div style={{ position: "absolute", left: 0, top: SAFE.bottom, width: W, bottom: 0, background: "rgba(0,229,255,.12)" }} />
          <div style={{ position: "absolute", left: SAFE.right, top: SAFE.top, right: 0, height: SAFE.bottom - SAFE.top, background: "rgba(0,229,255,.12)" }} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
