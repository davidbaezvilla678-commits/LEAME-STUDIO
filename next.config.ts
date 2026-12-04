import type { NextConfig } from "next";

// LEAME_EXPORT=1 genera una copia estática (carpeta out/) para compartir como vista previa.
// En Vercel no se usa: allí el sitio se publica normal.
const staticExport = process.env.LEAME_EXPORT === "1";
const isDev = process.env.NODE_ENV !== "production";
// En las versiones de prueba de Vercel (no en producción) se permite la barra
// de comentarios de Vercel; en producción la política queda cerrada.
const isPreview = process.env.VERCEL_ENV === "preview";
const toolbar = (list: string) => (isPreview ? ` ${list}` : "");

/**
 * Cabeceras de seguridad. El sitio no carga nada de terceros, así que la
 * política de contenido (CSP) solo permite el propio dominio.
 * - 'unsafe-inline' en scripts: Next.js mete pequeños scripts en línea en las
 *   páginas estáticas (y el script de arranque de layout.tsx). El sitio no
 *   muestra HTML escrito por visitantes, así que el riesgo es bajo.
 * - 'unsafe-inline' en estilos: las animaciones escriben estilos en línea.
 * - data: en imágenes: la textura de papel es un SVG en línea.
 * Si algún día agregas Google Analytics, un mapa, un video de YouTube, etc.,
 * hay que añadir su dominio aquí o no cargará.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${toolbar("https://vercel.live")}`,
  `style-src 'self' 'unsafe-inline'${toolbar("https://vercel.live")}`,
  `img-src 'self' data: blob:${toolbar("https://vercel.live https://vercel.com")}`,
  `font-src 'self'${toolbar("https://vercel.live https://assets.vercel.com")}`,
  `connect-src 'self'${isDev ? " ws:" : ""}${toolbar("https://vercel.live wss://ws-us3.pusher.com")}`,
  `frame-src ${isPreview ? "https://vercel.live" : "'none'"}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  // Nadie puede meter la página dentro de un iframe (evita "clickjacking").
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  ...(staticExport
    ? {
        output: "export",
        distDir: ".next-export",
        images: { unoptimized: true },
      }
    : {
        // 75 para todo; 90 solo para las propuestas (cuadrículas con letra
        // chica que se ensucia con más compresión).
        images: { qualities: [75, 90] },
        async headers() {
          return [{ source: "/:path*", headers: securityHeaders }];
        },
      }),
};

export default nextConfig;
