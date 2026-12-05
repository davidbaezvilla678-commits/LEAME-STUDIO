import { Config } from "@remotion/cli/config";

// MP4 H.264 compatible con Instagram/TikTok/WhatsApp.
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(92);
Config.setCodec("h264");
Config.setPixelFormat("yuv420p");
Config.setCrf(18);
// Navegador: si REMOTION_BROWSER está definido se usa ese Chrome
// (en este entorno no se puede descargar el de Remotion).
if (process.env.REMOTION_BROWSER) {
  Config.setBrowserExecutable(process.env.REMOTION_BROWSER);
}
