"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";

let registered = false;

/** Registra los plugins una sola vez y devuelve gsap + ScrollTrigger. */
export function getGsap() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger, CustomEase);
    // Mismo easing que el resto del sitio: cubic-bezier(.23,1,.32,1)
    CustomEase.create("leame", "0.23,1,0.32,1");
    registered = true;
  }
  return { gsap, ScrollTrigger };
}

/** Media query para activar animaciones solo si no se pidió reducir movimiento. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/** Y su opuesto: animaciones suaves (solo fundidos) para quien lo pidió. */
export const REDUCED = "(prefers-reduced-motion: reduce)";
