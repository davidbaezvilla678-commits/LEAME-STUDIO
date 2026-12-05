"use client";

import { useRef } from "react";
import { getGsap, MOTION_OK } from "@/lib/gsap";
import { useIsoLayoutEffect } from "@/lib/motion";
import { whenIdle } from "@/lib/idle";

/**
 * Fondo que cambia de color con el scroll.
 * Hay una capa fija por sección (en el mismo orden que la página). Cada capa
 * sube pegada al borde superior de su sección, como una cortina, con un
 * degradado corto encima para que el cambio se sienta suave.
 * Así el texto nunca queda sobre una mezcla de dos colores (antes, a media
 * transición, quedaba sobre un malva turbio sin contraste suficiente).
 * Solo se anima transform. Sin JS o con "reducir movimiento" cada sección
 * conserva su propio fondo (ver [data-tone-section] en globals.css).
 */
const STOPS = [
  { target: "#presentacion", color: "vino-profundo" },
  { target: "#servicios", color: "crema" },
  { target: "#propuestas", color: "papel" },
  { target: "#proceso", color: "papel" },
  { target: "#conversemos", color: "vino-profundo" },
  { target: "#contacto", color: "crema" },
  { target: "#pie", color: "vino" },
];

/* Alto del degradado sobre el borde de cada sección. Menor que el espacio
   inferior de las secciones, para que no alcance texto. */
const FEATHER = "min(12vh, 96px)";
const featherPx = () => Math.min(window.innerHeight * 0.12, 96);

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
    const place = () => {
      const max = window.innerHeight + featherPx();
      STOPS.forEach((s, i) => {
        const el = document.querySelector(s.target);
        if (!el) return;
        const top = el.getBoundingClientRect().top;
        gsap.set(layers[i], { y: Math.min(max, Math.max(0, top)) });
      });
    };
    if (mq.matches) place();

    let mm: ReturnType<typeof gsap.matchMedia> | undefined;
    const cancel = whenIdle(() => {
      mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        STOPS.forEach((s, i) => {
          if (!document.querySelector(s.target)) return;
          // La capa sigue exactamente al borde de la sección (y = borde),
          // desde que su degradado asoma por abajo hasta que llega arriba.
          gsap.fromTo(
            layers[i],
            { y: () => window.innerHeight + featherPx() },
            {
              y: 0,
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: s.target,
                start: () => `top bottom+=${featherPx()}`,
                end: "top top",
                scrub: true,
                invalidateOnRefresh: true,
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
          className="absolute inset-0 translate-y-[calc(100lvh+96px)] will-change-transform"
          style={{ backgroundColor: `var(--color-${s.color})` }}
        >
          <span
            className="absolute inset-x-0 bottom-full"
            style={{
              height: FEATHER,
              backgroundImage: `linear-gradient(to bottom, transparent, var(--color-${s.color}))`,
            }}
          />
        </div>
      ))}
    </div>
  );
}
