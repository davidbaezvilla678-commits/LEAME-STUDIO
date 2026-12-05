"use client";

import { useRef } from "react";
import LocalTime from "./LocalTime";
import RevealText from "./RevealText";
import { brand, contact, nav, ui } from "@/content/site";
import { getGsap, MOTION_OK } from "@/lib/gsap";
import { useIsoLayoutEffect } from "@/lib/motion";
import { whenIdle } from "@/lib/idle";

/**
 * Pie: eslogan, índice de secciones, contacto y el nombre del estudio
 * a todo lo ancho, que sube desde su base al llegar al final.
 */
export default function Footer() {
  const ref = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const { gsap } = getGsap();
    let mm: ReturnType<typeof gsap.matchMedia> | undefined;
    const cancel = whenIdle(() => {
      mm = gsap.matchMedia();
      mm.add(
        MOTION_OK,
        () => {
          // Cada letra sube un poco desfasada de la anterior.
          gsap.fromTo(
            "[data-footer-letter]",
            { yPercent: 70 },
            {
              yPercent: 0,
              ease: "none",
              stagger: 0.12,
              scrollTrigger: {
                trigger: "[data-footer-mark-wrap]",
                start: "top bottom",
                end: "bottom bottom",
                scrub: true,
              },
            },
          );
        },
        el,
      );
    });
    return () => {
      cancel();
      mm?.revert();
    };
  }, []);

  const linkClass =
    "inline-flex min-h-11 items-center text-crema/85 transition-colors duration-300 hover:text-crema";

  return (
    <footer
      ref={ref}
      id="pie"
      data-tone-section
      className="on-dark relative z-[1] overflow-hidden bg-vino text-crema"
    >
      <div className="mx-auto max-w-[1400px] px-5 pt-24 sm:px-8 md:pt-32 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <RevealText
            as="p"
            lang="en"
            text={brand.slogan}
            italicClassName="italic text-rosa"
            className="font-display text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[1.05] font-normal lg:col-span-6"
          />

          {/* En celular, secciones y contacto van lado a lado */}
          <div className="grid grid-cols-2 gap-6 lg:contents">
            <nav
              aria-label={ui.footerNav}
              className="lg:col-span-3 lg:col-start-8"
            >
              <p className="eyebrow text-crema/60">{ui.footerNav}</p>
              <ul className="mt-4">
                {nav.map((item, i) => (
                  <li key={item.href}>
                    <a href={item.href} className={`${linkClass} gap-3`}>
                      <span
                        aria-hidden
                        className="w-5 font-display text-sm text-rosa italic"
                      >
                        {["I", "II", "III", "IV", "V"][i]}
                      </span>
                      <span className="link-draw">{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="lg:col-span-2">
              <p className="eyebrow text-crema/60">{ui.footerContact}</p>
              <ul className="mt-4">
                {/* El correo de ejemplo no se muestra; aparece al poner el real. */}
                {contact.emailReady && (
                  <li>
                    <a
                      href={`mailto:${contact.email}`}
                      className={`${linkClass} break-all`}
                    >
                      <span className="link-draw">{contact.email}</span>
                    </a>
                  </li>
                )}
                <li>
                  <a
                    href={contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    <span className="link-draw">@{contact.instagram}</span>
                  </a>
                </li>
                <li className="flex min-h-11 items-center gap-2 text-crema/85">
                  {contact.city.split(",")[0]}
                  <span aria-hidden className="size-1 rounded-full bg-rosa" />
                  <LocalTime />
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Nombre a todo lo ancho (decorativo: el nombre ya está en el texto) */}
        <div
          data-footer-mark-wrap
          aria-hidden
          className="@container mt-16 overflow-hidden md:mt-24"
        >
          <p
            data-footer-mark
            className="pt-[0.12em] text-center font-display text-[27cqw] leading-[0.8] font-medium tracking-[0.01em] whitespace-nowrap text-crema select-none"
          >
            {Array.from(brand.name).map((letter, i) => (
              <span key={i} data-footer-letter className="inline-block">
                {letter}
              </span>
            ))}
          </p>
        </div>

        <div className="flex flex-col items-start justify-between gap-1 border-t border-crema/15 py-4 text-sm text-crema/75 sm:flex-row sm:items-center">
          <p className="py-3">
            © {new Date().getFullYear()} {brand.name} {brand.descriptor} ·{" "}
            {contact.city}
          </p>
          <a href="#inicio" className={`${linkClass} group gap-2`}>
            <span className="link-draw">{ui.backToTop}</span>
            <span aria-hidden className="arrow-up inline-block">
              ↑
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
