"use client";

import { RefObject } from "react";
import { getGsap, MOTION_OK, REDUCED } from "@/lib/gsap";
import { useIsoLayoutEffect } from "@/lib/motion";
import { whenIdle } from "@/lib/idle";

/**
 * Hace aparecer (fade + desplazamiento) los elementos [data-reveal]
 * dentro de `scope` cuando entran en pantalla, en pequeños grupos.
 * También dibuja las líneas [data-draw] y "escribe" los textos [data-write].
 */
export function useScrollReveal(scope: RefObject<HTMLElement | null>) {
  useIsoLayoutEffect(() => {
    const el = scope.current;
    if (!el) return;
    const { gsap, ScrollTrigger } = getGsap();
    let mm: ReturnType<typeof gsap.matchMedia> | undefined;
    const cancel = whenIdle(() => {
      mm = gsap.matchMedia();
      const below = (sel: string) =>
        Array.from(el.querySelectorAll<HTMLElement>(sel)).filter(
          (n) => n.getBoundingClientRect().top > window.innerHeight,
        );

      /* Con "reducir movimiento": nada se desplaza, solo aparece con un
         fundido suave. */
      mm.add(REDUCED, () => {
        const items = below("[data-reveal]");
        if (!items.length) return;
        gsap.set(items, { opacity: 0 });
        ScrollTrigger.batch(items, {
          start: "top 92%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              duration: 1.1,
              ease: "power1.out",
              stagger: 0.1,
              overwrite: true,
            }),
        });
      });

      mm.add(MOTION_OK, () => {
        // Frases en cursiva que se "escriben" de izquierda a derecha.
        below("[data-write]").forEach((w) => {
          const inner = w.querySelector("[data-write-inner]");
          gsap
            .timeline({
              scrollTrigger: { trigger: w, start: "top 88%", once: true },
              defaults: { duration: 1.5, ease: "power2.inOut" },
            })
            .fromTo(w, { xPercent: -101 }, { xPercent: 0 }, 0.15)
            .fromTo(inner, { xPercent: 101 }, { xPercent: 0 }, 0.15);
        });

        // Líneas finas que se dibujan de izquierda a derecha al entrar.
        const lines = Array.from(
          el.querySelectorAll<HTMLElement>("[data-draw]"),
        ).filter(
          (n) => n.getBoundingClientRect().top > window.innerHeight * 0.9,
        );
        if (lines.length) {
          gsap.set(lines, { scaleX: 0, transformOrigin: "left center" });
          ScrollTrigger.batch(lines, {
            start: "top 92%",
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, {
                scaleX: 1,
                duration: 1.2,
                ease: "leame",
                stagger: 0.12,
                overwrite: true,
              }),
          });
        }

        // Solo lo que aún no está en pantalla se prepara para aparecer.
        const items = below("[data-reveal]");
        if (!items.length) return;
        gsap.set(items, { opacity: 0, y: 24 });
        ScrollTrigger.batch(items, {
          start: "top 92%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: "leame",
              stagger: 0.1,
              overwrite: true,
            }),
        });
      });
    });
    return () => {
      cancel();
      mm?.revert();
    };
  }, []);
}
