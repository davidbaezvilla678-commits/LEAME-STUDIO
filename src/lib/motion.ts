import { useEffect, useLayoutEffect } from "react";

/** Easing de marca para Framer Motion. */
export const EASE = [0.23, 1, 0.32, 1] as const;

export const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** Evento para abrir el flujo de cotización del chat desde cualquier botón. */
export const QUOTE_EVENT = "leame:quote";
export function requestQuote(service?: string) {
  window.dispatchEvent(new CustomEvent(QUOTE_EVENT, { detail: { service } }));
}
