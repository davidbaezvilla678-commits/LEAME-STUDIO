"use client";

import { useRef } from "react";
import RevealText from "./RevealText";
import RotatingWord from "./RotatingWord";
import SectionLabel from "./SectionLabel";
import { useScrollReveal } from "./useScrollReveal";
import { services, servicesSection, ui } from "@/content/site";
import { getGsap, MOTION_OK } from "@/lib/gsap";
import { requestQuote, useIsoLayoutEffect } from "@/lib/motion";
import { whenIdle } from "@/lib/idle";

export default function Services() {
  const ref = useRef<HTMLElement>(null);
  useScrollReveal(ref);

  /* En celular no hay "hover": la fila que pasa por el centro de la
     pantalla se ilumina igual que al pasar el cursor en escritorio. */
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const { gsap, ScrollTrigger } = getGsap();
    let mm: ReturnType<typeof gsap.matchMedia> | undefined;
    const cancel = whenIdle(() => {
      mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (hover: none)`, () => {
        const rows = Array.from(
          el.querySelectorAll<HTMLElement>("[data-service]"),
        );
        rows.forEach((row) =>
          ScrollTrigger.create({
            trigger: row,
            start: "top 58%",
            end: "bottom 58%",
            onToggle: (self) => (row.dataset.active = String(self.isActive)),
          }),
        );
        return () => rows.forEach((r) => delete r.dataset.active);
      });
    });
    return () => {
      cancel();
      mm?.revert();
    };
  }, []);

  return (
    <section
      ref={ref}
      id="servicios"
      aria-labelledby="servicios-title"
      data-tone-section
      className="relative z-[1] bg-crema pt-20 pb-28 text-tinta md:pt-14 md:pb-40"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionLabel
              index="I"
              label={servicesSection.label}
              className="text-vino"
            />
            <RevealText
              id="servicios-title"
              text={servicesSection.title}
              srText={`${servicesSection.title} ${servicesSection.rotating[0]}`}
              after={
                <RotatingWord
                  words={servicesSection.rotating}
                  className="italic"
                />
              }
              className="mt-6 font-display text-[clamp(2.4rem,6vw,5.6rem)] leading-[1.02] font-normal tracking-[-0.015em] text-vino"
            />
          </div>
          <p
            data-reveal
            className="max-w-sm text-[1.02rem] leading-relaxed text-tinta/75 lg:col-span-4 lg:justify-self-end"
          >
            {servicesSection.intro}
          </p>
        </div>

        <ol className="mt-16 border-b border-tinta/15 md:mt-24">
          {services.map((s, i) => (
            <li
              key={s.title}
              data-reveal
              data-service
              className="group relative isolate"
            >
              {/* Línea superior que se dibuja al entrar */}
              <span
                aria-hidden
                data-draw
                className="absolute inset-x-0 top-0 h-px bg-tinta/15"
              />
              {/* Al pasar: un velo vino muy tenue entra desde la izquierda */}
              <span
                aria-hidden
                className="absolute inset-0 -z-10 origin-left scale-x-0 bg-vino/[0.035] transition-transform duration-[400ms] ease-leame group-hover:scale-x-100 group-data-[active=true]:scale-x-100"
              />
              <div className="grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-5 py-9 lg:grid-cols-12 lg:items-baseline lg:gap-x-8 lg:py-12">
                <span className="font-display text-lg text-vino/80 italic tabular-nums transition-transform duration-[400ms] ease-leame group-data-[active=true]:translate-x-1.5 lg:col-span-1 lg:group-hover:translate-x-3">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <h3 className="font-display text-[clamp(2rem,4.6vw,3.9rem)] leading-[1] font-normal text-vino lg:col-span-5">
                  {/* block (no inline-block): así la línea base de la fila es la del
                      primer renglón del título y el número no se desalinea. */}
                  <span className="block transition-transform duration-[400ms] ease-leame group-hover:translate-x-3 group-focus-within:translate-x-3 group-data-[active=true]:translate-x-3 lg:group-hover:translate-x-6 lg:group-focus-within:translate-x-6">
                    {s.title}
                  </span>
                </h3>

                <div className="col-start-2 lg:col-span-4 lg:col-start-auto">
                  <p className="max-w-md leading-relaxed text-tinta/80">
                    {s.description}
                  </p>
                  <ul
                    className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5"
                    aria-label={`${ui.serviceIncludes}: ${s.title}`}
                  >
                    {s.includes.map((item) => (
                      <li
                        key={item}
                        className="eyebrow flex items-center gap-2 text-xs text-tinta/70"
                      >
                        <span
                          aria-hidden
                          className="size-1 rounded-full bg-vino/50"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="col-start-2 lg:col-span-2 lg:col-start-auto lg:justify-self-end">
                  <a
                    href="#chat"
                    onClick={() => requestQuote(s.title)}
                    aria-label={`${servicesSection.cta} ${s.title}`}
                    className="-ml-1 inline-flex min-h-11 items-center gap-2 px-1 text-sm font-medium tracking-[0.04em] text-vino transition-opacity duration-300 ease-leame lg:opacity-70 lg:group-hover:opacity-100 lg:focus:opacity-100"
                  >
                    {servicesSection.cta}
                    <svg
                      aria-hidden
                      viewBox="0 0 20 10"
                      className="h-2.5 w-5 transition-transform duration-300 ease-leame group-hover:translate-x-1 group-data-[active=true]:translate-x-1.5"
                    >
                      <path
                        d="M0 5h18M14 1l4 4-4 4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.2"
                      />
                    </svg>
                  </a>
                </div>
              </div>
              <span
                aria-hidden
                className="absolute -bottom-[2px] left-0 h-[3px] w-full origin-left scale-x-0 bg-rosa transition-transform duration-[400ms] ease-leame group-hover:scale-x-100 group-focus-within:scale-x-100 group-data-[active=true]:scale-x-100"
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
