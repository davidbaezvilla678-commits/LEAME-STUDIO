"use client";

import { useId, useRef } from "react";
import { getGsap, MOTION_OK } from "@/lib/gsap";
import { requestQuote, useIsoLayoutEffect } from "@/lib/motion";

/**
 * Auricular rosa colgando de su cable rizado, como en la foto
 * "Ideas speak louder here". Se mece despacio todo el tiempo; al pasar el
 * cursor (o con el foco del teclado) "suena" y al tocarlo abre la
 * cotización del chat. Dibujado con formas, sin imágenes.
 *
 * Rebote de resorte: el cable rizado se estira y se encoge (scaleY) y el
 * auricular baja y sube con él. Al llegar a la sección cae y rebota hasta
 * quedarse quieto; luego sube y baja suave; al pasar el cursor o tocarlo,
 * da un jalón y vuelve a rebotar. Con "reducir movimiento", quieto.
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
  const cordRef = useRef<SVGSVGElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const tug = useRef<() => void>(() => {});

  useIsoLayoutEffect(() => {
    const cordEl = cordRef.current;
    const btn = btnRef.current;
    if (!cordEl || !btn) return;
    const { gsap, ScrollTrigger } = getGsap();
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      // s = cuánto se estira el cable (1 = largo normal).
      const spring = { s: 1 };
      const apply = () => {
        cordEl.style.transform = `scaleY(${spring.s})`;
        btn.style.transform = `translateY(${(spring.s - 1) * cord}px)`;
      };
      let idle: gsap.core.Tween | undefined;
      const bob = () => {
        idle = gsap.to(spring, {
          s: 1.035,
          duration: 1.7,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          onUpdate: apply,
        });
      };
      // Rebote: parte de `from` y oscila hasta el largo normal.
      const bounce = (from: number, strength = 0.3) => {
        idle?.kill();
        gsap.killTweensOf(spring);
        gsap
          .timeline({ onComplete: bob })
          .to(spring, {
            s: from,
            duration: 0.16,
            ease: "power2.out",
            onUpdate: apply,
          })
          .to(spring, {
            s: 1,
            duration: 2.4,
            ease: `elastic.out(1, ${strength})`,
            onUpdate: apply,
          });
      };
      tug.current = () => bounce(1.16, 0.25);

      spring.s = 0.55; // antes de entrar: recogido, listo para caer
      apply();
      const st = ScrollTrigger.create({
        trigger: btn.closest("section") ?? btn,
        start: "top 35%",
        onEnter: () => bounce(0.55, 0.28),
        onEnterBack: () => bounce(1.12, 0.3),
      });
      return () => {
        st.kill();
        idle?.kill();
        gsap.killTweensOf(spring);
        tug.current = () => {};
        cordEl.style.transform = "";
        btn.style.transform = "";
      };
    });
    return () => mm.revert();
  }, [cord]);

  return (
    <div
      className={`handset-swing pointer-events-none absolute top-0 ${className}`}
      style={{ width }}
    >
      {/* Cable: sale del borde superior de la sección */}
      <svg
        aria-hidden
        ref={cordRef}
        viewBox={`0 0 20 ${cord}`}
        className="mx-auto block w-[20px] origin-top overflow-visible will-change-transform"
        style={{ height: cord }}
      >
        <path
          d={`M10 0 ${coil}`}
          fill="none"
          stroke="#c99891"
          strokeWidth="1.6"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <button
        ref={btnRef}
        type="button"
        onPointerEnter={(e) => e.pointerType === "mouse" && tug.current()}
        onClick={() => {
          tug.current();
          requestQuote();
        }}
        aria-label={label}
        className="group pointer-events-auto -mt-1 block w-full cursor-pointer rounded-full will-change-transform"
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
