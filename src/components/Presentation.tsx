"use client";

import { useEffect, useRef, useState } from "react";
import Button from "./Button";
import RevealText from "./RevealText";
import { useScrollReveal } from "./useScrollReveal";
import { contact, presentationSection } from "@/content/site";

/**
 * Presentación en video (vertical, 30 s, sin audio).
 * - Se reproduce sola, en silencio y en bucle, solo mientras está en
 *   pantalla; al salir se pausa (no gasta batería ni datos).
 * - Con "reducir movimiento" no arranca sola: se ve la portada y el botón.
 * - Siempre hay un botón para pausar o reproducir (WCAG 2.2.2).
 * - preload="none": el video no se descarga hasta que hace falta.
 */
export default function Presentation() {
  const ref = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  useScrollReveal(ref);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!userPaused.current && !reduce.matches) {
            v.play().catch(() => {});
          }
        } else if (!v.paused) {
          v.pause();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  const s = presentationSection;
  return (
    <section
      ref={ref}
      id="presentacion"
      aria-labelledby="presentacion-title"
      data-tone-section
      className="on-dark relative z-[1] overflow-hidden bg-vino-profundo pt-10 pb-28 text-crema md:pt-14 md:pb-40"
    >
      <div className="relative mx-auto grid max-w-[1400px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-8 lg:px-12">
        <div className="lg:col-span-6 lg:col-start-1 lg:pt-10">
          <p className="eyebrow flex items-center gap-4 text-rosa">
            <span
              aria-hidden
              data-draw
              className="h-px w-10 bg-current opacity-40"
            />
            <span>{s.label}</span>
          </p>
          <RevealText
            id="presentacion-title"
            text={s.title}
            italicClassName="italic text-rosa"
            className="mt-6 font-display text-[clamp(2.6rem,6.4vw,5.8rem)] leading-[1.02] font-normal tracking-[-0.015em]"
          />
          <p
            data-reveal
            className="mt-8 max-w-md leading-relaxed text-crema/85"
          >
            {s.intro}
          </p>
          <div data-reveal className="mt-10">
            <Button href={contact.instagramUrl} variant="outline" external>
              {`${s.cta} @${contact.instagram}`}
            </Button>
          </div>
        </div>

        <div className="flex justify-center lg:col-span-5 lg:col-start-8 lg:justify-end">
          <figure
            data-reveal
            className="relative w-[min(78vw,360px)] overflow-hidden rounded-[28px] bg-vino-profundo shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)] ring-1 ring-rosa/25"
          >
            <video
              ref={video}
              className="block aspect-[9/16] w-full"
              src="/video/leame-presentacion.mp4"
              poster="/video/leame-presentacion.jpg"
              width={720}
              height={1280}
              muted
              loop
              playsInline
              preload="none"
              aria-label="Video de presentación de LÉAME Creative Studio"
              aria-describedby="presentacion-desc"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
            />
            <figcaption id="presentacion-desc" className="sr-only">
              {s.description}
            </figcaption>
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? s.pause : s.play}
              className="absolute right-4 bottom-4 grid size-12 place-items-center rounded-full bg-vino-profundo/75 text-crema ring-1 ring-crema/30 backdrop-blur-sm transition-[background-color,transform] duration-200 ease-leame hover:bg-vino active:scale-[0.94] active:duration-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rosa"
            >
              {/* Los dos íconos están encimados: uno se desvanece con un leve
                  desenfoque mientras entra el otro (se lee como un solo cambio). */}
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className={`col-start-1 row-start-1 size-5 fill-current transition-[opacity,transform,filter] duration-200 ease-leame ${
                  playing
                    ? "scale-100 opacity-100 blur-0"
                    : "scale-75 opacity-0 blur-[2px]"
                }`}
              >
                <rect x="6" y="5" width="4" height="14" rx="1" />
                <rect x="14" y="5" width="4" height="14" rx="1" />
              </svg>
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className={`col-start-1 row-start-1 size-5 fill-current transition-[opacity,transform,filter] duration-200 ease-leame ${
                  playing
                    ? "scale-75 opacity-0 blur-[2px]"
                    : "scale-100 opacity-100 blur-0"
                }`}
              >
                <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
              </svg>
            </button>
          </figure>
        </div>
      </div>
    </section>
  );
}
