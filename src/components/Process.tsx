"use client";

import { useRef } from "react";
import RevealText from "./RevealText";
import SectionLabel from "./SectionLabel";
import { useScrollReveal } from "./useScrollReveal";
import { process, processSection } from "@/content/site";
import { getGsap, MOTION_OK } from "@/lib/gsap";
import { useIsoLayoutEffect } from "@/lib/motion";
import { whenIdle } from "@/lib/idle";

/**
 * Línea vertical que se dibuja con el scroll y activa cada paso
 * en orden cuando la alcanza.
 */
export default function Process() {
  const list = useRef<HTMLOListElement>(null);
  const section = useRef<HTMLElement>(null);
  useScrollReveal(section);

  useIsoLayoutEffect(() => {
    const el = list.current;
    if (!el) return;
    const { gsap, ScrollTrigger } = getGsap();
    let mm: ReturnType<typeof gsap.matchMedia> | undefined;
    const cancel = whenIdle(() => {
      mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const line = el.querySelector("[data-line]");
        const steps = Array.from(
          el.querySelectorAll<HTMLElement>("[data-step]"),
        );
        const mark = "top 62%";

        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: mark,
              end: "bottom 62%",
              scrub: 0.4,
            },
          },
        );

        steps.forEach((step) => {
          step.dataset.active = "false";
          ScrollTrigger.create({
            trigger: step,
            start: mark,
            onEnter: () => (step.dataset.active = "true"),
            onLeaveBack: () => (step.dataset.active = "false"),
          });
        });

        return () => steps.forEach((s) => delete s.dataset.active);
      });
    });
    return () => {
      cancel();
      mm?.revert();
    };
  }, []);

  return (
    <section
      ref={section}
      id="proceso"
      aria-labelledby="proceso-title"
      data-tone-section
      className="relative z-[1] bg-papel py-28 text-tinta md:py-40"
    >
      <div className="mx-auto grid max-w-[1400px] gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-36">
            <SectionLabel
              index="III"
              label={processSection.label}
              className="text-vino"
            />
            <RevealText
              id="proceso-title"
              text={processSection.title}
              className="mt-6 font-display text-[clamp(2.4rem,6vw,5.6rem)] leading-[1.02] font-normal tracking-[-0.015em] text-vino"
            />
            <p
              data-reveal
              className="mt-8 max-w-sm leading-relaxed text-tinta/75"
            >
              {processSection.intro}
            </p>
          </div>
        </div>

        <ol ref={list} className="relative lg:col-span-6 lg:col-start-7">
          <span
            aria-hidden
            className="absolute top-5 bottom-5 left-[23px] w-px bg-tinta/15"
          />
          <span
            aria-hidden
            data-line
            className="absolute top-5 bottom-5 left-[23px] w-px origin-top bg-vino"
          />

          {process.map((step, i) => (
            <li
              key={step.title}
              data-step
              className="group relative pb-16 pl-20 last:pb-0 md:pb-24 md:pl-24"
            >
              <span
                aria-hidden
                className="absolute top-0 left-0 grid size-12 place-items-center overflow-hidden rounded-full border border-vino/30 bg-papel"
              >
                <span className="absolute inset-0 rounded-full bg-vino transition-transform duration-500 ease-leame group-data-[active=false]:scale-0" />
                <span className="relative font-display text-lg text-crema italic transition-opacity duration-500 group-data-[active=false]:opacity-0">
                  {i + 1}
                </span>
                <span className="absolute font-display text-lg text-vino italic opacity-0 transition-opacity duration-500 group-data-[active=false]:opacity-100">
                  {i + 1}
                </span>
              </span>
              <div className="transition-transform duration-700 ease-leame group-data-[active=false]:translate-x-2">
                <p className="eyebrow pt-1 text-vino/75">{step.pillar}</p>
                <h3 className="mt-2 transition-opacity duration-700 ease-leame group-data-[active=false]:opacity-60 font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-none font-normal text-vino">
                  <span className="sr-only">Paso {i + 1}: </span>
                  {step.title}
                </h3>
                <p
                  data-reveal
                  className="mt-4 max-w-md leading-relaxed text-tinta/80"
                >
                  {step.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
