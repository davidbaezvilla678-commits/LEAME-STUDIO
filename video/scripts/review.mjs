// Uso (desde video/): COMP=Marca REMOTION_BROWSER=<chrome> node scripts/review.mjs <outdir> <guias 0|1> frame1 frame2 ...
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
const [outdir, guias, ...frames] = process.argv.slice(2);
const root = new URL("..", import.meta.url).pathname; // carpeta video/
const serveUrl = await bundle({ entryPoint: path.join(root, "src/index.ts"), publicDir: path.join(root, "public") });
const browserExecutable = process.env.REMOTION_BROWSER;
const inputProps = { guias: guias === "1" };
const composition = await selectComposition({ serveUrl, id: process.env.COMP || "Presentacion", inputProps, browserExecutable });
for (const fr of frames) {
  await renderStill({ composition, serveUrl, output: `${outdir}/f${String(fr).padStart(4, "0")}.png`, frame: +fr, inputProps, browserExecutable, scale: 0.5, imageFormat: "png" });
  process.stdout.write(fr + " ");
}
console.log("ok");
