"use client";

import { useRef } from "react";
import { getGsap, MOTION_OK } from "@/lib/gsap";
import { useIsoLayoutEffect } from "@/lib/motion";
import { whenIdle } from "@/lib/idle";

/**
 * Fondo que cambia de color con el scroll, sin cortes entre secciones.
 * Hay una capa fija por sección (en el mismo orden que la página); cada una
 * se funde encima de la anterior cuando su sección entra en pantalla.
 * Solo se anima la opacidad. Sin JS o con "reducir movimiento" cada sección
 * conserva su propio fondo (ver [data-tone-section] en globals.css).
 */
const STOPS = [
  { target: "#presentacion", color: "bg-vino-profundo" },
  { target: "#servicios", color: "bg-crema" },
  { target: "#propuestas", color: "bg-papel" },
  { target: "#proceso", color: "bg-papel" },
  { target: "#conversemos", color: "bg-vino-profundo" },
  { target: "#contacto", color: "bg-crema" },
  { target: "#pie", color: "bg-vino" },
];

/* La transición ocurre cuando la sección nueva ya ocupa buena parte de la
   pantalla (de 80% a 40%). Si empezara apenas asoma, mientras lees la sección
   anterior el fondo ya sería una mezcla turbia de los dos colores. */
const START = 0.8;
const END = 0.4;

export default function ToneShift() {
  const ref = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const layers = Array.from(root.children) as HTMLElement[];
    const { gsap } = getGsap();
    const mq = window.matchMedia(MOTION_OK);

    // Estado inicial inmediato (p. ej. si se abre la página en #contacto),
    // así nunca se ve una sección sin su fondo mientras carga lo demás.
    if (mq.matches) {
      const h = window.innerHeight;
      STOPS.forEach((s, i) => {
        const el = document.querySelector(s.target);
        if (!el) return;
        const t = el.getBoundingClientRect().top / h;
        const p = Math.min(1, Math.max(0, (START - t) / (START - END)));
        gsap.set(layers[i], { opacity: p });
      });
    }

    let mm: ReturnType<typeof gsap.matchMedia> | undefined;
    const cancel = whenIdle(() => {
      mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        STOPS.forEach((s, i) => {
          if (!document.querySelector(s.target)) return;
          gsap.fromTo(
            layers[i],
            { opacity: 0 },
            {
              opacity: 1,
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: s.target,
                start: `top ${START * 100}%`,
                end: `top ${END * 100}%`,
                scrub: 0.6, // pequeño retardo: el color "alcanza" al scroll con suavidad
              },
            },
          );
        });
      });
    }, 300);
    return () => {
      cancel();
      mm?.revert();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[100lvh]"
    >
      {STOPS.map((s) => (
        <div
          key={s.target}
          className={`absolute inset-0 opacity-0 ${s.color}`}
        />
      ))}
    </div>
  );
}
