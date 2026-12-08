"use client";

import { useRef } from "react";
import { marquee } from "@/content/site";
import { getGsap, MOTION_OK } from "@/lib/gsap";
import { useIsoLayoutEffect } from "@/lib/motion";
import { whenIdle } from "@/lib/idle";

/**
 * Cinta con los servicios, siempre en movimiento.
 * Reacciona al scroll: acelera cuando bajas rápido y cambia de sentido
 * cuando subes. Fuera de pantalla se detiene para no gastar batería.
 * Con "reducir movimiento" queda quieta.
 */
export default function Marquee() {
  const root = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const { gsap, ScrollTrigger } = getGsap();
    let mm: ReturnType<typeof gsap.matchMedia> | undefined;
    const cancel = whenIdle(() => {
      mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const track = el.querySelector("[data-marquee-track]");
        // Una vuelta completa (la mitad de la pista, que está duplicada) en 40 s.
        const loop = gsap.fromTo(
          track,
          { xPercent: 0 },
          { xPercent: -50, ease: "none", duration: 40, repeat: -1 },
        );
        loop.totalTime(loop.duration() * 200); // margen para poder ir hacia atrás
        let direction = 1;
        const settle = gsap.quickTo(loop, "timeScale", {
          duration: 1.2,
          ease: "power3.out",
        });

        // Se detiene mientras el cursor está encima (WCAG 2.2.2: poder
        // pausar lo que se mueve solo).
        let active = false;
        let held = false;
        const hold = () => {
          held = true;
          loop.pause();
        };
        const release = () => {
          held = false;
          if (active) loop.play();
        };
        el.addEventListener("pointerenter", hold);
        el.addEventListener("pointerleave", release);

        ScrollTrigger.create({
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => {
            active = self.isActive;
            if (active && !held) loop.play();
            else loop.pause();
          },
          onUpdate: (self) => {
            const v = self.getVelocity(); // px por segundo
            if (v !== 0) direction = v > 0 ? 1 : -1;
            const boost = Math.min(5, 1 + Math.abs(v) / 400);
            loop.timeScale(boost * direction);
            settle(direction); // y vuelve suave a la velocidad normal
          },
        });
        return () => {
          el.removeEventListener("pointerenter", hold);
          el.removeEventListener("pointerleave", release);
        };
      });
    }, 400);
    return () => {
      cancel();
      mm?.revert();
    };
  }, []);

  const row = (
    <ul className="flex shrink-0 items-center">
      {marquee.map((item, i) => (
        <li
          key={item}
          className={`px-[0.6em] font-display text-[clamp(2rem,5vw,4.2rem)] leading-none font-normal whitespace-nowrap ${
            // Sin puntos entre palabras: se alternan cursiva y redonda.
            i % 2 === 0 ? "italic" : "text-rosa"
          }`}
        >
          {item}
        </li>
      ))}
    </ul>
  );

  return (
    <div
      ref={root}
      className="on-dark relative z-[1] overflow-hidden bg-vino text-crema"
    >
      <p className="sr-only">Servicios: {marquee.join(", ")}.</p>
      <div className="py-10 md:py-14">
        <div
          aria-hidden
          data-marquee-track
          className="flex w-max will-change-transform"
        >
          {row}
          {row}
        </div>
      </div>
    </div>
  );
}
