import Logo from "./Logo";
import { brand, contact } from "@/content/site";

/**
 * Sobre de papel con una tarjeta de la marca asomando.
 * Hecho solo con formas y tipografía (sin imágenes).
 * Al hacer scroll, la tarjeta sale del sobre (parallax en Hero.tsx).
 */
export default function Envelope() {
  return (
    <div aria-hidden className="relative mt-16 w-[min(80vw,440px)] select-none lg:mt-24">
      <div data-parallax="envelope" className="relative aspect-[1.45] -rotate-[5deg]">
        {/* Sombra suave de apoyo */}
        <div className="absolute inset-x-[6%] -bottom-6 h-10 rounded-[50%] bg-vino-profundo/70 blur-2xl" />

        {/* Solapa abierta (parte trasera) */}
        <svg viewBox="0 0 145 100" className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="none">
          <polygon points="0,0 72.5,-38 145,0" className="fill-crema" />
          <polygon points="0,0 72.5,-38 145,0" className="fill-vino/10" />
          <rect x="0" y="0" width="145" height="100" rx="2" className="fill-crema" />
          <rect x="0" y="0" width="145" height="100" rx="2" className="fill-vino/[0.06]" />
        </svg>

        {/* Tarjeta */}
        <div
          data-parallax="card"
          className="absolute inset-x-[7%] -top-[34%] flex h-[96%] flex-col items-center justify-start rounded-[3px] bg-papel pt-[9%] text-vino shadow-[0_24px_50px_-28px_rgb(53_16_15/0.6)]"
        >
          <Logo size="lg" />
          <span className="mt-[7%] h-px w-10 bg-rosa" />
          <p className="mt-[6%] font-script text-[clamp(1.25rem,3.4vw,1.7rem)] leading-none text-vino/85">{brand.tagline}</p>
          <p className="eyebrow mt-[6%] text-[0.55rem] text-vino/60">{contact.city}</p>
        </div>

        {/* Bolsillo frontal con pliegues en V */}
        <svg viewBox="0 0 145 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
          <polygon points="0,30 72.5,62 145,30 145,100 0,100" className="fill-crema" />
          <polyline points="0,100 72.5,62 145,100" className="fill-none stroke-vino/15" strokeWidth="0.4" />
          <polyline points="0,30 72.5,62 145,30" className="fill-none stroke-vino/20" strokeWidth="0.4" />
          <polygon points="0,30 72.5,62 0,100" className="fill-vino/[0.035]" />
          <polygon points="145,30 72.5,62 145,100" className="fill-vino/[0.05]" />
        </svg>

        {/* Sello de lacre */}
        <div data-parallax="seal" className="absolute top-[62%] left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="relative grid size-[clamp(52px,7vw,68px)] place-items-center rounded-full bg-vino shadow-[0_6px_16px_-6px_rgb(53_16_15/0.8),inset_0_-3px_6px_rgb(53_16_15/0.6),inset_0_2px_3px_rgb(214_165_159/0.25)]">
            <span className="absolute inset-[5px] rounded-full border border-rosa/35" />
            <span className="font-display text-[clamp(1.4rem,2.6vw,1.9rem)] text-rosa italic">L</span>
          </div>
        </div>
      </div>
    </div>
  );
}
