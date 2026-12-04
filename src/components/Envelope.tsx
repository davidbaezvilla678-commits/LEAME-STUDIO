import Logo from "./Logo";
import Stamp from "./Stamp";
import { brand, contact } from "@/content/site";

/**
 * Sobre de papel con una tarjeta de la marca asomando.
 * Hecho solo con formas y tipografía (sin imágenes).
 *
 * Al cargar (Hero.tsx): el sobre llega cerrado, la solapa se abre y la
 * tarjeta sale. Al hacer scroll, la tarjeta sigue saliendo (parallax).
 * El estado por defecto es el sobre ABIERTO, así se ve bien sin JavaScript
 * y con "reducir movimiento".
 */
export default function Envelope() {
  return (
    <div
      aria-hidden
      className="relative mt-16 w-[min(80vw,440px)] select-none lg:mt-24"
    >
      <div
        data-parallax="envelope"
        className="relative aspect-[1.45] -rotate-[5deg] [perspective:1200px]"
      >
        {/* Sombra suave de apoyo */}
        <div className="absolute inset-x-[6%] -bottom-6 h-10 rounded-[50%] bg-vino-profundo/70 blur-2xl" />

        {/* Interior del sobre */}
        <svg
          viewBox="0 0 145 100"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
        >
          <rect
            x="0"
            y="0"
            width="145"
            height="100"
            rx="2"
            className="fill-crema"
          />
          <rect
            x="0"
            y="0"
            width="145"
            height="100"
            rx="2"
            className="fill-vino/[0.06]"
          />
        </svg>

        {/* Solapa. Cerrada apunta hacia abajo hasta el sello; abierta gira hacia
            arriba y queda detrás de la tarjeta (estado por defecto). */}
        <div
          data-env-flap
          className="absolute inset-x-0 top-0 z-[1] h-[62%] origin-top [transform:rotateX(180deg)_scaleY(0.613)]"
        >
          <svg
            viewBox="0 0 145 62"
            className="h-full w-full overflow-visible"
            preserveAspectRatio="none"
          >
            <polygon points="0,0 145,0 72.5,62" className="fill-crema" />
            <polygon points="0,0 145,0 72.5,62" className="fill-vino/10" />
            <polyline
              points="0,0 72.5,62 145,0"
              className="fill-none stroke-vino/20"
              strokeWidth="0.5"
            />
          </svg>
        </div>

        {/* Tarjeta. El marco recorta lo que quede por debajo del sobre,
            así puede esconderse "dentro" antes de salir. */}
        <div className="absolute inset-0 z-[2] [clip-path:inset(-200%_-40%_0_-40%)]">
          <div
            data-parallax="card"
            className="absolute inset-x-[7%] -top-[34%] h-[96%]"
          >
            <div
              data-env-card
              className="flex h-full flex-col items-center justify-start rounded-[3px] bg-papel pt-[9%] text-vino shadow-[0_24px_50px_-28px_rgb(53_16_15/0.6)]"
            >
              <Logo size="lg" />
              <span className="mt-[7%] h-px w-10 bg-rosa" />
              <p className="mt-[6%] font-script text-[clamp(1.25rem,3.4vw,1.7rem)] leading-none text-vino/85">
                {brand.tagline}
              </p>
              <p className="eyebrow mt-[6%] text-[0.55rem] text-vino/60">
                {contact.city}
              </p>
            </div>
          </div>
        </div>

        {/* Bolsillo frontal con pliegues en V */}
        <svg
          viewBox="0 0 145 100"
          className="absolute inset-0 z-[3] h-full w-full"
          preserveAspectRatio="none"
        >
          <polygon
            points="0,30 72.5,62 145,30 145,100 0,100"
            className="fill-crema"
          />
          <polyline
            points="0,100 72.5,62 145,100"
            className="fill-none stroke-vino/15"
            strokeWidth="0.4"
          />
          <polyline
            points="0,30 72.5,62 145,30"
            className="fill-none stroke-vino/20"
            strokeWidth="0.4"
          />
          <polygon points="0,30 72.5,62 0,100" className="fill-vino/[0.035]" />
          <polygon
            points="145,30 72.5,62 145,100"
            className="fill-vino/[0.05]"
          />
        </svg>

        {/* Matasellos con texto que gira (esquina inferior derecha) */}
        <div
          data-stamp
          className="absolute -right-[8%] -bottom-[20%] z-[7] size-[clamp(104px,11vw,148px)] rotate-[5deg]"
        >
          <Stamp className="h-full w-full" />
        </div>

        {/* Sello de lacre */}
        <div
          data-parallax="seal"
          className="absolute top-[62%] left-1/2 z-[6] -translate-x-1/2 -translate-y-1/2"
        >
          <div
            data-env-seal
            className="relative grid size-[clamp(52px,7vw,68px)] place-items-center rounded-full bg-vino shadow-[0_6px_16px_-6px_rgb(53_16_15/0.8),inset_0_-3px_6px_rgb(53_16_15/0.6),inset_0_2px_3px_rgb(214_165_159/0.25)]"
          >
            <span className="absolute inset-[5px] rounded-full border border-rosa/35" />
            <span className="font-display text-[clamp(1.4rem,2.6vw,1.9rem)] text-rosa italic">
              L
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
