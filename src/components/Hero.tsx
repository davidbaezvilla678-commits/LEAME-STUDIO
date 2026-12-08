"use client";

import { useRef } from "react";
import Image from "next/image";
import { animate, stagger } from "framer-motion";
import Button from "./Button";
import { brand, hero, ui } from "@/content/site";
import telefono from "@/assets/hero/telefono-terciopelo.jpg";
import {
  EASE,
  prefersReducedMotion,
  requestQuote,
  useIsoLayoutEffect,
} from "@/lib/motion";
import { plain, splitWords } from "@/lib/words";

/**
 * Inicio: una sola palabra enorme (LÉAME), la foto de la campaña encima
 * de las letras y datos pequeños en las esquinas. Un único movimiento de
 * entrada: las letras suben desde su línea y la foto llega con ellas.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const letters = Array.from(brand.name);
  const support = splitWords(hero.title);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    (window as Window & { __leameReady?: boolean }).__leameReady = true;
    if (prefersReducedMotion()) return;

    const q = (s: string) => Array.from(el.querySelectorAll<HTMLElement>(s));
    const controls = [
      animate(
        q("[data-hero-word]"),
        { transform: ["translateY(105%)", "translateY(0%)"] },
        { duration: 1.1, ease: EASE, delay: stagger(0.06, { startDelay: 0.1 }) },
      ),
      animate(
        q('[data-hero-reveal="photo"]'),
        {
          opacity: [0, 1],
          transform: ["translateY(28px)", "translateY(0px)"],
        },
        { duration: 1.1, ease: EASE, delay: 0.3 },
      ),
      animate(
        q('[data-hero-reveal="rest"]'),
        { opacity: [0, 1] },
        { duration: 0.8, ease: EASE, delay: 0.75 },
      ),
    ];
    return () => controls.forEach((c) => c.stop());
  }, []);

  return (
    <section
      ref={root}
      id="inicio"
      aria-labelledby="hero-title"
      className="on-dark relative isolate flex min-h-svh flex-col pt-24 pb-8 text-crema sm:pt-28 lg:pb-10"
    >
      {/* Esquinas superiores */}
      <div
        data-hero-reveal="rest"
        className="mx-auto flex w-full max-w-[1400px] items-start justify-between px-5 text-crema/75 sm:px-8 lg:px-12"
      >
        <p className="eyebrow">{ui.heroCorners.topLeft}</p>
        <p className="eyebrow">{ui.heroCorners.topRight}</p>
      </div>

      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-5 sm:px-8 lg:px-12">
        {/* La palabra */}
        <div className="relative mt-10 sm:mt-6">
          <h1
            id="hero-title"
            className="text-center font-display text-[clamp(5.4rem,27vw,22.5rem)] leading-[0.82] font-normal tracking-[-0.025em]"
          >
            <span className="sr-only">
              {brand.name} {brand.descriptor}
            </span>
            <span aria-hidden className="inline-flex">
              {letters.map((l, i) => (
                // El acento de la É sobresale: la máscara se agranda hacia arriba.
                <span key={i} className="mask-line -mt-[0.3em] pt-[0.3em]">
                  <span data-hero-word>{l}</span>
                </span>
              ))}
            </span>
          </h1>

          {/* La foto, encima de las letras */}
          <figure
            data-hero-reveal="photo"
            className="absolute top-[58%] left-[56%] z-10 w-[min(38vw,13rem)] -translate-x-1/2 sm:top-[60%] sm:w-[min(28vw,15rem)] lg:left-[46%] lg:w-[min(19vw,17.5rem)]"
          >
            {/* Luz suave detrás, como si la foto estuviera iluminada */}
            <span
              aria-hidden
              className="absolute -inset-[30%] -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(214_165_159/0.22),transparent)]"
            />
            <Image
              src={telefono}
              alt="Auricular de teléfono rosa colgando de su cable sobre un sillón de terciopelo vino, de la campaña de LÉAME."
              sizes="(min-width: 1024px) 19vw, (min-width: 640px) 28vw, 42vw"
              preload
              className="h-auto w-full rounded-[2px] shadow-[0_2px_4px_rgb(0_0_0/0.25),0_18px_30px_-8px_rgb(0_0_0/0.45),0_50px_90px_-30px_rgb(0_0_0/0.7)]"
            />
          </figure>
        </div>

        {/* Texto de apoyo y botones */}
        <div
          data-hero-reveal="rest"
          className="relative z-20 mt-[min(64vw,15.5rem)] sm:mt-[min(40vw,16rem)] lg:mt-14 lg:ml-auto lg:w-[min(30rem,38%)]"
        >
          <p className="font-display text-[clamp(1.35rem,2vw,1.75rem)] leading-[1.2] text-balance">
            <span className="sr-only">{plain(hero.title)}</span>
            <span aria-hidden>
              {support.map((w, i) => (
                <span key={i} className={w.italic ? "italic text-rosa" : undefined}>
                  {w.text}
                  {i < support.length - 1 ? " " : null}
                </span>
              ))}
            </span>
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button href="#chat" onClick={() => requestQuote()}>
              {hero.primaryCta}
            </Button>
            <Button href="#servicios" variant="outline">
              {hero.secondaryCta}
            </Button>
          </div>
        </div>
      </div>

      {/* Esquina inferior */}
      <div
        data-hero-reveal="rest"
        className="mx-auto mt-10 w-full max-w-[1400px] px-5 text-crema/75 sm:px-8 lg:mt-0 lg:px-12"
      >
        <p className="eyebrow">{ui.heroCorners.bottom}</p>
      </div>
    </section>
  );
}
