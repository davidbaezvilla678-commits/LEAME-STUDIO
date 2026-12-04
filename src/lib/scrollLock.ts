import type Lenis from "lenis";

const getLenis = () =>
  (window as Window & { __leameLenis?: Lenis }).__leameLenis;

/** Bloquea el scroll del fondo (menú abierto). */
export function lockScroll() {
  getLenis()?.stop();
  document.documentElement.style.overflow = "hidden";
}

export function unlockScroll() {
  document.documentElement.style.overflow = "";
  getLenis()?.start();
}
