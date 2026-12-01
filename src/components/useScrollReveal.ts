"use client";

import { RefObject } from "react";
import { getGsap, MOTION_OK } from "@/lib/gsap";
import { useIsoLayoutEffect } from "@/lib/motion";
import { whenIdle } from "@/lib/idle";

/**
 * Hace aparecer (fade + desplazamiento) los elementos [data-reveal]
 * dentro de `scope` cuando entran en pantalla, en pequeños grupos.
 */
export function useScrollReveal(scope: RefObject<HTMLElement | null>) {
  useIsoLayoutEffect(() => {
    const el = scope.current;
    if (!el) return;
    const { gsap, ScrollTrigger } = getGsap();
    let mm: ReturnType<typeof gsap.matchMedia> | undefined;
    const cancel = whenIdle(() => {
    mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      // Solo lo que aún no está en pantalla se prepara para aparecer.
      const items = Array.from(el.querySelectorAll<HTMLElement>("[data-reveal]")).filter(
        (n) => n.getBoundingClientRect().top > window.innerHeight,
      );
      if (!items.length) return;
      gsap.set(items, { opacity: 0, y: 36 });
      ScrollTrigger.batch(items, {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, { opacity: 1, y: 0, duration: 0.7, ease: "leame", stagger: 0.08, overwrite: true }),
      });
    });
    });
    return () => {
      cancel();
      mm?.revert();
    };
  }, []);
}
