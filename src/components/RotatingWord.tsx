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
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (words.length < 2 || prefersReducedMotion()) return;
    let timer = 0;
    let visible = false;
    const start = () => {
      if (timer || !visible || document.hidden) return;
      timer = window.setInterval(() => {
        setIndex((i) => {
          setPrev(i);
          return (i + 1) % words.length;
        });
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
