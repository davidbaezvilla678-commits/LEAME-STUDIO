"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { getGsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Scroll suave con Lenis, sincronizado con el ticker de GSAP para que
 * ScrollTrigger lea la misma posición en cada frame.
 * Con "reducir movimiento" activado no se usa Lenis.
 */
/** Arranca despacio, acelera y frena despacio (sin tirones al hacer clic en el menú). */
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export default function SmoothScroll() {
  useEffect(() => {
    const { gsap, ScrollTrigger } = getGsap();
    let lenis: Lenis | null = null;
    const tick = (time: number) => lenis?.raf(time * 1000);

    if (!prefersReducedMotion()) {
      // lerp más bajo = el scroll "se desliza" un poco más al soltar la rueda.
      lenis = new Lenis({
        lerp: 0.085,
        wheelMultiplier: 0.85,
        touchMultiplier: 1,
      });
      lenis.on("scroll", ScrollTrigger.update);
      (window as Window & { __leameLenis?: Lenis }).__leameLenis = lenis;
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // Enlaces internos (#seccion): scroll suave + mover el foco para teclado.
    const onClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey
      )
        return;
      const link = (e.target as Element | null)?.closest?.('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute("href")!.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      e.preventDefault();
      if (lenis) {
        // Viaje con arranque y frenado suaves; más largo cuanto más lejos.
        const distance = Math.abs(target.getBoundingClientRect().top);
        const duration = Math.min(1.8, Math.max(1, 0.8 + distance / 4000));
        const offset = -Number(target.dataset.scrollOffset ?? 0);
        lenis.scrollTo(target, { duration, easing: easeInOutCubic, offset });
      } else target.scrollIntoView();
      if (!target.hasAttribute("tabindex"))
        target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
      history.pushState(null, "", `#${id}`);
    };
    document.addEventListener("click", onClick);

    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, []);

  return null;
}
