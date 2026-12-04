import type { Metadata, Viewport } from "next";
import { siteUrl } from "@/content/site";
import { Bodoni_Moda, Jost, Pinyon_Script } from "next/font/google";
import Providers from "@/components/Providers";
import "./globals.css";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});
const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});
const pinyon = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pinyon",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title: "LÉAME Creative Studio · Branding y marketing en Querétaro",
  description:
    "Estudio creativo en Querétaro. Branding, marketing, social media, content creation y dirección creativa para marcas que quieren verse como lo que son.",
  openGraph: {
    title: "LÉAME Creative Studio",
    description:
      "Every brand has a story. Branding, marketing y contenido en Querétaro, México.",
    locale: "es_MX",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#4a1a1c",
  width: "device-width",
  initialScale: 1,
};

/*
 * Marca <html> con .js antes del primer pintado para preparar las entradas.
 * Si el JavaScript de la página no arranca en 3 s, se quita la clase
 * y todo el contenido queda visible.
 */
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');setTimeout(function(){if(!window.__leameReady){d.classList.remove('js')}},3000)})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es-MX"
      className={`${bodoni.variable} ${jost.variable} ${pinyon.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="grain">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
