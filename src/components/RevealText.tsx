"use client";

import { createElement, Fragment, useRef, type ReactNode } from "react";
import { getGsap, MOTION_OK } from "@/lib/gsap";
import { useIsoLayoutEffect } from "@/lib/motion";
import { whenIdle } from "@/lib/idle";
import { plain, splitWords } from "@/lib/words";

type Props = {
  text: string;
  as?: "h2" | "h3" | "p";
  className?: string;
  id?: string;
  italicClassName?: string;
  lang?: string;
  /** Algo más que se revela al final, en línea nueva (p. ej. una palabra que rota). */
  after?: ReactNode;
  /** Texto para lectores de pantalla si `after` agrega contenido visual. */
  srText?: string;
};

/**
 * Título que se revela palabra por palabra con máscara al entrar en pantalla.
 * El texto completo queda disponible para lectores de pantalla.
 */
export default function RevealText({
  text,
  as = "h2",
  className = "",
  id,
  italicClassName = "italic",
  lang,
  after,
  srText,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const words = splitWords(text);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const { gsap } = getGsap();
    let mm: ReturnType<typeof gsap.matchMedia> | undefined;
    // Se prepara en un momento libre: estos títulos están fuera de pantalla al cargar.
    const cancel = whenIdle(() => {
      mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) return; // ya visible: no lo escondemos
        gsap.from(el.querySelectorAll("[data-word]"), {
          yPercent: 110,
          duration: 0.95,
          ease: "leame",
          stagger: 0.045,
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });
    });
    return () => {
      cancel();
      mm?.revert();
    };
  }, []);

  return createElement(
    as,
    { ref, id, className, lang },
    <>
      <span className="sr-only">{srText ?? plain(text)}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="mask-line">
              <span
                data-word
                className={w.italic ? italicClassName : undefined}
              >
                {w.text}
              </span>
              {i < words.length - 1 && !w.breakAfter ? "\u00a0" : null}
            </span>
            {w.breakAfter ? <br /> : null}
          </Fragment>
        ))}
        {after ? (
          <>
            <br />
            <span className="mask-line">
              <span data-word>{after}</span>
            </span>
          </>
        ) : null}
      </span>
    </>,
  );
}
