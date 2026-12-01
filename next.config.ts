import type { NextConfig } from "next";

// LEAME_EXPORT=1 genera una copia estática (carpeta out/) para compartir como vista previa.
// En Vercel no se usa: allí el sitio se publica normal.
const staticExport = process.env.LEAME_EXPORT === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(staticExport ? { output: "export", distDir: ".next-export" } : {}),
};

export default nextConfig;
