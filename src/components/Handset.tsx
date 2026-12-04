"use client";

import { useId } from "react";
import { requestQuote } from "@/lib/motion";

/**
 * Auricular rosa colgando de su cable rizado, como en la foto
 * "Ideas speak louder here". Se mece despacio todo el tiempo; al pasar el
 * cursor (o con el foco del teclado) "suena" y al tocarlo abre la
 * cotización del chat. Dibujado con formas, sin imágenes.
 * `cord`: largo visible del cable en px (cuelga desde el borde superior
 * de la sección). `width`: ancho del auricular en px.
 */
export default function Handset({
  cord,
  width,
  label,
  className = "",
}: {
  cord: number;
  width: number;
  label: string;
  className?: string;
}) {
  // Cada rizo mide 3.5 px de alto.
  const coils = Math.round(cord / 3.5);
  // Id propio: hay dos auriculares (celular y escritorio) en la página.
  const grad = `hs-${useId().replace(/:/g, "")}`;
  // Cable rizado: pequeñas curvas que alternan de lado.
  const coil = Array.from({ length: coils }, (_, i) =>
    i % 2 ? "q -7 1.75 0 3.5" : "q 7 1.75 0 3.5",
  ).join(" ");
  const height = Math.round(width * 2.9);

  return (
    <div
      className={`handset-swing pointer-events-none absolute top-0 ${className}`}
      style={{ width }}
    >
      {/* Cable: sale del borde superior de la sección */}
      <svg
        aria-hidden
        viewBox={`0 0 20 ${cord}`}
        className="mx-auto block w-[20px] overflow-visible"
        style={{ height: cord }}
      >
        <path
          d={`M10 0 ${coil}`}
          fill="none"
          stroke="#c99891"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      <button
        type="button"
        onClick={() => requestQuote()}
        aria-label={label}
        className="group pointer-events-auto -mt-1 block w-full cursor-pointer rounded-full"
      >
        <svg
          aria-hidden
          viewBox="0 0 60 174"
          className="handset-ring block w-full"
          style={{ height }}
        >
          <defs>
            <linearGradient id={grad} x1="0" x2="1">
              <stop offset="0" stopColor="#b98078" />
              <stop offset="0.45" stopColor="#e2b2aa" />
              <stop offset="1" stopColor="#c48d85" />
            </linearGradient>
          </defs>
          {/* Mango */}
          <path
            d="M19 40 C14 70 14 104 19 134 L41 134 C46 104 46 70 41 40 Z"
            fill={`url(#${grad})`}
          />
          {/* Auricular (arriba) y bocina (abajo) */}
          <ellipse cx="30" cy="26" rx="27" ry="23" fill={`url(#${grad})`} />
          <ellipse cx="30" cy="148" rx="27" ry="23" fill={`url(#${grad})`} />
          <ellipse cx="30" cy="26" rx="17" ry="14" fill="#c99189" />
          <ellipse cx="30" cy="148" rx="17" ry="14" fill="#c99189" />
          {/* Orificios */}
          {[-7, 0, 7].flatMap((dx) =>
            [-6, 0, 6].map((dy) => (
              <g key={`${dx}${dy}`}>
                <circle cx={30 + dx} cy={26 + dy} r="1.5" fill="#8f5852" />
                <circle cx={30 + dx} cy={148 + dy} r="1.5" fill="#8f5852" />
              </g>
            )),
          )}
          {/* Brillo */}
          <path
            d="M24 46 C21 74 21 100 24 128"
            fill="none"
            stroke="#f4d6d0"
            strokeOpacity="0.7"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
}
