"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

type Props = {
  words: string[];
  className?: string;
  /** Milisegundos que se queda cada palabra. */
  interval?: number;
};

/**
 * Palabra que cambia sola: la actual sube y sale, la siguiente entra desde abajo.
 * Todas las palabras ocupan la misma celda, así el ancho no salta.
 * Decorativa (aria-hidden): el texto completo va aparte para lectores de pantalla.
 * Se detiene fuera de pantalla, con la pestaña oculta y con "reducir movimiento".
 */
export default function RotatingWord({
  words,
  className = "",
  interval = 2600,
}: Props) {
  // Un solo contador: la palabra actual y la que sale se derivan de él.
  const [tick, setTick] = useState(0);
  const index = tick % words.length;
  const prev = tick > 0 ? (tick - 1) % words.length : null;
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (words.length < 2 || prefersReducedMotion()) return;
    let timer = 0;
    let visible = false;
    // Da dos vueltas y se queda en la primera palabra: lo que se mueve
    // solo no debe moverse para siempre (WCAG 2.2.2).
    let changes = 0;
    const max = words.length * 2;
    const start = () => {
      if (timer || !visible || document.hidden || changes >= max) return;
      timer = window.setInterval(() => {
        changes += 1;
        setTick((t) => t + 1);
        if (changes >= max) stop();
      }, interval);
    };
    const stop = () => {
      window.clearInterval(timer);
      timer = 0;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    if (ref.current) io.observe(ref.current);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    return () => {
      stop();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [words.length, interval]);

  return (
    <span
      ref={ref}
      aria-hidden
      className={`mask-line inline-grid! ${className}`}
    >
      {words.map((w, i) => {
        const state = i === index ? "in" : i === prev ? "out" : "wait";
        return (
          <span
            key={w}
            data-state={state}
            className={`col-start-1 row-start-1 whitespace-nowrap will-change-transform ${
              state === "in"
                ? "translate-y-0 transition-transform duration-700 ease-leame"
                : state === "out"
                  ? "-translate-y-[110%] transition-transform duration-700 ease-leame"
                  : "translate-y-[110%]"
            }`}
          >
            {w}
          </span>
        );
      })}
    </span>
  );
}
