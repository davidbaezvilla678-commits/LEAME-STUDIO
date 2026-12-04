"use client";

import { useRef } from "react";
import { animate, stagger } from "framer-motion";
import Button from "./Button";
import Envelope from "./Envelope";
import WriteOn from "./WriteOn";
import LocalTime from "./LocalTime";
import { brand, contact, hero, ui } from "@/content/site";
import { getGsap, MOTION_OK } from "@/lib/gsap";
import {
  EASE,
  prefersReducedMotion,
  requestQuote,
  useIsoLayoutEffect,
} from "@/lib/motion";
import { plain, splitWords } from "@/lib/words";
import { whenIdle } from "@/lib/idle";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const words = splitWords(hero.title);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    (window as Window & { __leameReady?: boolean }).__leameReady = true;

    /* Entrada escalonada (Framer Motion) */
    const controls: { stop: () => void }[] = [];
    if (!prefersReducedMotion()) {
      const q = (s: string) => Array.from(el.querySelectorAll<HTMLElement>(s));
      const fadeUp = {
        opacity: [0, 1],
        transform: ["translateY(18px)", "translateY(0px)"],
      };
      controls.push(
        animate(
          q('[data-hero-reveal="script"]'),
          { opacity: [0, 1] },
          { duration: 0.4, ease: EASE, delay: 0.1 },
        ),
        /* La frase en cursiva se "escribe" de izquierda a derecha. */
        animate(
          q("[data-hero-reveal=script] [data-write]"),
          { transform: ["translateX(-101%)", "translateX(0%)"] },
          { duration: 1.5, ease: [0.65, 0, 0.35, 1], delay: 0.1 },
        ),
        animate(
          q("[data-hero-reveal=script] [data-write-inner]"),
          { transform: ["translateX(101%)", "translateX(0%)"] },
          { duration: 1.5, ease: [0.65, 0, 0.35, 1], delay: 0.1 },
        ),
        animate(
          q("[data-hero-word]"),
          { transform: ["translateY(110%)", "translateY(0%)"] },
          {
            duration: 0.7,
            ease: EASE,
            delay: stagger(0.035, { startDelay: 0.22 }),
          },
        ),
        animate(q('[data-hero-reveal="sub"]'), fadeUp, {
          duration: 0.7,
          ease: EASE,
          delay: 0.7,
        }),
        animate(q('[data-hero-reveal="cta"]'), fadeUp, {
          duration: 0.6,
          ease: EASE,
          delay: stagger(0.08, { startDelay: 0.85 }),
        }),
        animate(
          q('[data-hero-reveal="art"]'),
          {
            opacity: [0, 1],
            transform: ["translateY(40px)", "translateY(0px)"],
          },
          { duration: 0.7, ease: EASE, delay: 0.45 },
        ),
        animate(
          q('[data-hero-reveal="meta"]'),
          { opacity: [0, 1] },
          { duration: 0.7, ease: EASE, delay: 1.1 },
        ),
      );

      /* El sobre llega cerrado, el sello se presiona, la solapa se abre
         y la tarjeta sale. El estado final es el mismo que sin animación. */
      const flap = el.querySelector<HTMLElement>("[data-env-flap]");
      const card = el.querySelector<HTMLElement>("[data-env-card]");
      const seal = el.querySelector<HTMLElement>("[data-env-seal]");
      if (flap && card && seal) {
        const closed = "rotateX(0deg) scaleY(1)";
        const open = "rotateX(180deg) scaleY(0.613)";
        flap.style.zIndex = "5"; // cerrada: por encima de la tarjeta y del bolsillo
        flap.style.transform = closed;
        card.style.transform = "translateY(100%)"; // escondida dentro del sobre

        controls.push(
          animate(
            seal,
            { transform: ["scale(1)", "scale(0.9)", "scale(1)"] },
            { duration: 0.45, ease: EASE, delay: 1.0 },
          ),
        );
        const opening = animate(
          flap,
          { transform: [closed, open] },
          { duration: 0.7, ease: EASE, delay: 1.3 },
        );
        opening.then(() => {
          flap.style.zIndex = ""; // abierta: vuelve detrás de la tarjeta
        });
        controls.push(
          opening,
          animate(
            card,
            { transform: ["translateY(100%)", "translateY(0%)"] },
            { duration: 0.7, ease: EASE, delay: 2.0 },
          ),
        );
      }
    }

    /* Parallax y salida atados al scroll (GSAP) */
    const { gsap, ScrollTrigger } = getGsap();
    let mm: ReturnType<typeof gsap.matchMedia> | undefined;
    const cancel = whenIdle(() => {
      mm = gsap.matchMedia();
      mm.add(
        MOTION_OK,
        () => {
          const scrub = {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: true,
          };
          gsap.to("[data-hero-content]", {
            yPercent: -14,
            opacity: 0,
            ease: "none",
            scrollTrigger: { ...scrub, end: "bottom 25%" },
          });
          gsap.to('[data-parallax="envelope"]', {
            y: 90,
            rotate: -2,
            ease: "none",
            scrollTrigger: scrub,
          });
          gsap.to('[data-parallax="card"]', {
            y: -70,
            rotate: 3,
            ease: "none",
            scrollTrigger: scrub,
          });
          gsap.to('[data-parallax="seal"]', {
            y: 18,
            rotate: 28,
            ease: "none",
            scrollTrigger: scrub,
          });
          gsap.to('[data-parallax="ring"]', {
            y: -120,
            rotate: 40,
            ease: "none",
            scrollTrigger: scrub,
          });
        },
        el,
      );

      /* El texto del matasellos gira siempre; acelera con el scroll y
         cambia de sentido al subir, igual que la cinta. */
      mm.add(
        MOTION_OK,
        () => {
          const ring = el.querySelector("[data-stamp-spin]");
          if (!ring) return;
          const spin = gsap.to(ring, {
            rotation: 360,
            svgOrigin: "50 50",
            duration: 28,
            ease: "none",
            repeat: -1,
          });
          spin.totalTime(spin.duration() * 200); // margen para girar al revés
          let direction = 1;
          const settle = gsap.quickTo(spin, "timeScale", {
            duration: 1.2,
            ease: "power3.out",
          });
          ScrollTrigger.create({
            trigger: el,
            start: "top top",
            end: "bottom top",
            onToggle: (self) => (self.isActive ? spin.play() : spin.pause()),
            onUpdate: (self) => {
              const v = self.getVelocity();
              if (v !== 0) direction = v > 0 ? 1 : -1;
              spin.timeScale(Math.min(6, 1 + Math.abs(v) / 300) * direction);
              settle(direction);
            },
          });
        },
        el,
      );

      /* Inclinación 3D del sobre siguiendo al cursor. */
      mm.add(
        `${MOTION_OK} and (pointer: fine)`,
        () => {
          const tilt = el.querySelector<HTMLElement>("[data-tilt]");
          if (!tilt) return;
          gsap.set(tilt, { transformPerspective: 900 });
          const opts = { duration: 0.9, ease: "power3.out" };
          const rx = gsap.quickTo(tilt, "rotationX", opts);
          const ry = gsap.quickTo(tilt, "rotationY", opts);
          const move = (e: PointerEvent) => {
            const r = tilt.getBoundingClientRect();
            const dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
            const dy =
              (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
            ry(Math.max(-1, Math.min(1, dx)) * 14);
            rx(Math.max(-1, Math.min(1, dy)) * -10);
          };
          const leave = () => {
            rx(0);
            ry(0);
          };
          el.addEventListener("pointermove", move, { passive: true });
          el.addEventListener("pointerleave", leave);
          return () => {
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", leave);
          };
        },
        el,
      );
    }, 600);

    return () => {
      controls.forEach((c) => c.stop());
      cancel();
      mm?.revert();
    };
  }, []);

  return (
    <section
      ref={root}
      id="inicio"
      aria-labelledby="hero-title"
      className="on-dark relative isolate flex min-h-svh flex-col justify-center pt-28 pb-16 text-crema lg:pt-32 lg:pb-24"
    >
      {/* Anillo decorativo, solo forma */}
      <div
        data-parallax="ring"
        aria-hidden
        className="pointer-events-none absolute top-[12%] -left-[18vw] -z-10 aspect-square w-[46vw] min-w-[320px] rounded-full border border-rosa/20"
      >
        {/* Punto que recorre el anillo */}
        <span className="orbit-slow absolute inset-0">
          <span className="absolute top-0 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rosa/80" />
        </span>
      </div>

      <div
        data-hero-content
        className="mx-auto grid w-full max-w-[1400px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12"
      >
        <div className="lg:col-span-7">
          <p
            data-hero-reveal="script"
            className="font-script text-[clamp(2.1rem,4.2vw,3.4rem)] leading-none text-rosa"
          >
            <WriteOn>{brand.tagline}</WriteOn>
          </p>

          <h1
            id="hero-title"
            className="mt-6 font-display text-[clamp(2.35rem,5.4vw,5.1rem)] leading-[1.04] font-normal tracking-[-0.01em] text-balance"
          >
            <span className="sr-only">{plain(hero.title)}</span>
            <span aria-hidden>
              {words.map((w, i) => (
                <span key={i} className="mask-line">
                  <span
                    data-hero-word
                    className={w.italic ? "italic text-rosa" : undefined}
                  >
                    {w.text}
                  </span>
                  {i < words.length - 1 ? " " : null}
                </span>
              ))}
            </span>
          </h1>

          <p
            data-hero-reveal="sub"
            className="mt-8 max-w-[34rem] text-[clamp(1.02rem,1.3vw,1.15rem)] leading-relaxed font-light text-crema/85"
          >
            {hero.subtitle}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <span data-hero-reveal="cta" className="inline-block">
              <Button
                href="#conversemos"
                onClick={() => requestQuote()}
                className="btn-shine"
              >
                {hero.primaryCta}
              </Button>
            </span>
            <span data-hero-reveal="cta" className="inline-block">
              <Button href="#servicios" variant="outline">
                {hero.secondaryCta}
              </Button>
            </span>
          </div>
        </div>

        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div data-hero-reveal="art">
            {/* El sobre se inclina siguiendo al cursor (solo escritorio) */}
            <div data-tilt>
              <div className="float-slow">
                <Envelope />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        data-hero-reveal="meta"
        className="mx-auto mt-14 flex w-full max-w-[1400px] items-end justify-between px-5 text-crema/70 sm:px-8 lg:absolute lg:inset-x-0 lg:bottom-8 lg:mt-0 lg:px-12"
      >
        <p className="eyebrow flex items-center gap-3">
          {contact.city}
          <span aria-hidden className="live-dot size-1 rounded-full bg-rosa" />
          <LocalTime />
        </p>
        <p className="eyebrow hidden sm:block">{ui.heroMeta}</p>
      </div>
    </section>
  );
}
