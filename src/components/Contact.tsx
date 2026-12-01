"use client";

import { useRef } from "react";
import Button from "./Button";
import Logo from "./Logo";
import RevealText from "./RevealText";
import SectionLabel from "./SectionLabel";
import { useScrollReveal } from "./useScrollReveal";
import { brand, contact, contactSection, ui } from "@/content/site";
import { requestQuote } from "@/lib/motion";

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  useScrollReveal(ref);

  const details = [
    { label: ui.instagramLabel, value: `@${contact.instagram}`, href: contact.instagramUrl, external: true },
    { label: ui.studioLabel, value: contact.city },
  ];

  return (
    <>
      <section
        ref={ref}
        id="contacto"
        aria-labelledby="contacto-title"
        className="relative z-[1] bg-crema pt-28 pb-24 text-tinta md:pt-40 md:pb-32"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          {/* Fila 1: título y datos, alineados por la base */}
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-8">
              <SectionLabel index="IV" label={contactSection.label} className="text-vino" />
              <RevealText
                id="contacto-title"
                text={contactSection.title}
                className="mt-6 max-w-[14ch] font-display text-[clamp(2.6rem,7.4vw,7rem)] leading-[1] font-normal tracking-[-0.02em] text-vino"
              />
            </div>

            <dl className="grid gap-6 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1 lg:pb-3">
              {details.map((d) => (
                <div key={d.label} data-reveal className="border-t border-tinta/15 pt-4">
                  <dt className="eyebrow text-tinta/70">{d.label}</dt>
                  <dd className="mt-1 text-lg">
                    {d.href ? (
                      <a
                        href={d.href}
                        {...(d.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="inline-flex min-h-11 items-center text-vino underline decoration-vino/25 underline-offset-[6px] transition-colors duration-300 hover:decoration-vino"
                      >
                        {d.value}
                      </a>
                    ) : (
                      <span className="inline-flex min-h-11 items-center">{d.value}</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Fila 2: texto + correo grande, y la llamada a la acción */}
          <div className="mt-14 grid gap-10 border-t border-tinta/15 pt-12 lg:mt-20 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-8">
              <p data-reveal className="max-w-md leading-relaxed text-tinta/80">
                {contactSection.intro}
              </p>
              <a
                data-reveal
                href={`mailto:${contact.email}`}
                className="group relative mt-6 inline-block py-1 font-display text-[clamp(1.7rem,4.6vw,3.6rem)] leading-tight break-all text-vino italic sm:break-normal"
              >
                {contact.email}
                <span aria-hidden className="absolute bottom-0 left-0 h-[2px] w-full bg-vino/25" />
                <span
                  aria-hidden
                  className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-vino transition-transform duration-700 ease-leame group-hover:scale-x-100 group-focus-visible:scale-x-100"
                />
              </a>
            </div>
            <div data-reveal className="lg:col-span-4 lg:pb-2">
              <Button href="#conversemos" tone="light" onClick={() => requestQuote()}>
                {contactSection.cta}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <footer className="on-dark relative z-[1] bg-vino text-crema">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center px-5 pt-24 pb-8 text-center sm:px-8 md:pt-28 lg:px-12">
          <Logo size="lg" />
          <RevealText
            as="p"
            lang="en"
            text={brand.slogan}
            italicClassName="italic text-rosa"
            className="mt-8 font-display text-[clamp(1.5rem,2.6vw,2.1rem)] leading-tight font-normal"
          />
          <div className="mt-20 flex w-full flex-col items-center justify-between gap-2 border-t border-crema/15 pt-4 text-sm text-crema/75 sm:flex-row">
            <p className="py-3">
              © {new Date().getFullYear()} {brand.name} {brand.descriptor} · {contact.city}
            </p>
            <div className="flex gap-4">
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center px-2 transition-colors hover:text-crema"
              >
                {ui.instagramLabel}
              </a>
              <a href="#inicio" className="inline-flex min-h-11 items-center px-2 transition-colors hover:text-crema">
                {ui.backToTop}
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
