"use client";

import { useRef } from "react";
import Button from "./Button";
import Footer from "./Footer";
import RevealText from "./RevealText";
import SectionLabel from "./SectionLabel";
import { useScrollReveal } from "./useScrollReveal";
import { contact, contactSection, ui } from "@/content/site";

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  useScrollReveal(ref);

  // Dato principal en grande: el correo cuando ya sea el real; mientras
  // tanto, Instagram (el correo de ejemplo nunca se muestra).
  const main = contact.emailReady
    ? {
        label: ui.emailLabel,
        value: contact.email,
        href: `mailto:${contact.email}`,
        external: false,
      }
    : {
        label: ui.instagramLabel,
        value: `@${contact.instagram}`,
        href: contact.instagramUrl,
        external: true,
      };

  const details = [
    ...(contact.emailReady
      ? [
          {
            label: ui.instagramLabel,
            value: `@${contact.instagram}`,
            href: contact.instagramUrl,
            external: true,
          },
        ]
      : []),
    { label: ui.studioLabel, value: contact.city },
  ];

  return (
    <>
      <section
        ref={ref}
        id="contacto"
        aria-labelledby="contacto-title"
        data-tone-section
        className="relative z-[1] bg-crema pt-28 pb-24 text-tinta md:pt-40 md:pb-32"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          {/* Fila 1: título; a la derecha, el texto y la llamada a la acción alineados por la base */}
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-8">
              <SectionLabel
                index="V"
                label={contactSection.label}
                className="text-vino"
              />
              <RevealText
                id="contacto-title"
                text={contactSection.title}
                className="mt-6 max-w-[14ch] font-display text-[clamp(2.6rem,7.4vw,7rem)] leading-[1] font-normal tracking-[-0.02em] text-vino"
              />
            </div>
            <div className="lg:col-span-4 lg:pb-3">
              <p data-reveal className="max-w-sm leading-relaxed text-tinta/80">
                {contactSection.intro}
              </p>
              <div data-reveal className="mt-8">
                {/* Alternativa directa al chat: abre la conversación en Instagram
                    (no regresa a la sección anterior). */}
                <Button href={contact.instagramDm} tone="light" external>
                  {contactSection.cta}
                </Button>
              </div>
            </div>
          </div>

          {/* Fila 2: correo grande y datos */}
          <div className="relative mt-16 grid gap-10 pt-10 lg:mt-24 lg:grid-cols-12 lg:items-end lg:gap-8">
            <span
              aria-hidden
              data-draw
              className="absolute inset-x-0 top-0 h-px bg-tinta/15"
            />
            <div className="lg:col-span-8">
              <p data-reveal className="eyebrow text-tinta/75">
                {main.label}
              </p>
              <a
                data-reveal
                href={main.href}
                {...(main.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="group relative mt-3 inline-block py-1 font-display text-[clamp(1.7rem,4.6vw,3.6rem)] leading-tight break-all text-vino italic sm:break-normal"
              >
                {main.value}
                <span
                  aria-hidden
                  className="absolute bottom-0 left-0 h-[2px] w-full bg-vino/25"
                />
                <span
                  aria-hidden
                  className="absolute bottom-0 left-0 h-[2px] w-full origin-right scale-x-0 bg-vino transition-transform duration-300 ease-leame group-hover:origin-left group-hover:scale-x-100 group-focus-visible:origin-left group-focus-visible:scale-x-100"
                />
              </a>
            </div>

            <dl className="grid grid-cols-2 gap-6 lg:col-span-4 lg:pb-2">
              {details.map((d) => (
                <div key={d.label} data-reveal>
                  <dt className="eyebrow text-tinta/75">{d.label}</dt>
                  <dd className="mt-1 text-lg">
                    {d.href ? (
                      <a
                        href={d.href}
                        {...(d.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="inline-flex min-h-11 items-center text-vino"
                      >
                        <span className="link-draw link-draw--rest">
                          {d.value}
                        </span>
                      </a>
                    ) : (
                      <span className="inline-flex min-h-11 items-center">
                        {d.value}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
