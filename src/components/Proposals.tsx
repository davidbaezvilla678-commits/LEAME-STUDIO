"use client";

import { useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import RevealText from "./RevealText";
import SectionLabel from "./SectionLabel";
import { useScrollReveal } from "./useScrollReveal";
import { proposals, proposalsSection } from "@/content/site";
import aurora from "@/assets/propuestas/aurora.jpg";
import mora from "@/assets/propuestas/mora.jpg";
import telefono from "@/assets/propuestas/leame-telefono.jpg";

const images: Record<string, StaticImageData> = {
  aurora,
  mora,
  "leame-telefono": telefono,
};

/**
 * Propuestas: marcas que imaginó el estudio (no son clientes).
 * Tres tarjetas tipo portafolio; la imagen se acerca un poco al pasar el
 * cursor y cada tarjeta aparece al hacer scroll.
 */
export default function Proposals() {
  const ref = useRef<HTMLElement>(null);
  useScrollReveal(ref);

  return (
    <section
      ref={ref}
      id="propuestas"
      aria-labelledby="propuestas-title"
      data-tone-section
      className="relative z-[1] bg-papel py-28 text-tinta md:py-40"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel
              index="II"
              label={proposalsSection.label}
              className="text-vino"
            />
            <RevealText
              id="propuestas-title"
              text={proposalsSection.title}
              className="mt-6 font-display text-[clamp(2.4rem,6vw,5.6rem)] leading-[1.02] font-normal tracking-[-0.015em] text-vino"
            />
          </div>
          <p
            data-reveal
            className="max-w-md leading-relaxed text-tinta/75 lg:col-span-5 lg:justify-self-end"
          >
            {proposalsSection.intro}
          </p>
        </div>

        <ul className="mt-16 grid gap-x-8 gap-y-14 md:mt-24 md:grid-cols-3">
          {proposals.map((p, i) => (
            <li
              key={p.name}
              data-reveal
              className={`group ${i === 1 ? "md:mt-16" : ""}`}
            >
              <figure>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-crema ring-1 ring-tinta/10">
                  <Image
                    src={images[p.image]}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 1400px) 430px, (min-width: 768px) 31vw, 92vw"
                    quality={90}
                    placeholder="blur"
                    className="object-cover transition-transform duration-[1.2s] ease-leame group-hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="mt-6">
                  <p className="eyebrow text-vino/80">{p.kind}</p>
                  <h3 className="mt-3 font-display text-[clamp(1.9rem,2.8vw,2.6rem)] leading-none font-normal text-vino">
                    {p.name}
                  </h3>
                  <p className="mt-3 font-display text-lg text-vino/80 italic">
                    {p.phrase}
                  </p>
                  <p className="mt-3 max-w-sm leading-relaxed text-tinta/80">
                    {p.text}
                  </p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
