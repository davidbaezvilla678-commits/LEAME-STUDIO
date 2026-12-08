import React from "react";
import { Composition } from "remotion";
import { Presentacion } from "./Video";
import { Hola } from "./v2/Hola";
import { Marca } from "./v3/Marca";
import { DUR_LEEME, Leeme } from "./v4/Leeme";
import { DUR } from "./v2/tema";
import { DURATION, FPS, H, W } from "./theme";

export const Root: React.FC = () => (
  <>
  <Composition
    id="Presentacion"
    component={Presentacion}
    durationInFrames={DURATION}
    fps={FPS}
    width={W}
    height={H}
    // guias: true dibuja la zona segura de Reels (solo para revisar).
    defaultProps={{ guias: false }}
  />
  {/* Versión 2: más limpia, 30 s a 120 BPM */}
  <Composition id="Hola" component={Hola} durationInFrames={DUR} fps={FPS} width={W} height={H} defaultProps={{ guias: false }} />
  {/* Versión 3: el mismo concepto con la identidad real de LÉAME */}
  <Composition id="Marca" component={Marca} durationInFrames={DUR} fps={FPS} width={W} height={H} defaultProps={{ guias: false }} />
  {/* Reel "Léeme antes de irte": historia desde el cliente, 30 s */}
  <Composition id="Leeme" component={Leeme} durationInFrames={DUR_LEEME} fps={FPS} width={W} height={H} defaultProps={{ guias: false }} />
  </>
);
